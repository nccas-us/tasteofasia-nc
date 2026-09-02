// Pure parsing helpers for the draw.io booth map. No file I/O lives here so
// the logic stays unit-testable; see import-booth-map.mjs for the I/O wrapper.

export const ADJACENCY_MAX_DISTANCE = 45;

export const ZONE_CATEGORY = {
  A: "food",
  B: "food",
  C: "bazaar",
  D: "bazaar",
  E: "bazaar",
  F: "food_truck",
};

const CELL_RE = /<mxCell\b([^>]*?)>\s*<mxGeometry\b([^>]*?)\/>/gs;
const BOOTH_LABEL_RE = /^([A-F])(\d+)$/;

function attr(source, name) {
  const m = source.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? m[1] : null;
}

export function decodeLabel(raw) {
  if (!raw) return "";

  // Layer 1 (XML): Decode entities, ampersand last to avoid double-decoding
  let text = raw
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

  // Strip HTML tags (empty string, not spaces, to preserve word boundaries)
  text = text.replace(/<[^>]+>/g, "");

  // Layer 2 (HTML): Decode entities again, ampersand last
  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/ /g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

  // Collapse whitespace and trim
  return text.replace(/\s+/g, " ").trim();
}

function styleValue(style, key) {
  const m = (style ?? "").match(new RegExp(`(?:^|;)${key}=([^;]*)`));
  return m ? m[1] : null;
}

function* eachCell(xml) {
  CELL_RE.lastIndex = 0;
  let m;
  while ((m = CELL_RE.exec(xml)) !== null) {
    const [, cellAttrs, geomAttrs] = m;
    const style = attr(cellAttrs, "style") ?? "";
    yield {
      style,
      label: decodeLabel(attr(cellAttrs, "value")),
      x: Number(attr(geomAttrs, "x") ?? 0),
      y: Number(attr(geomAttrs, "y") ?? 0),
      w: Number(attr(geomAttrs, "width") ?? 0),
      h: Number(attr(geomAttrs, "height") ?? 0),
      rotation: Number(styleValue(style, "rotation") ?? 0),
    };
  }
}

export function parseBooths(xml) {
  const booths = [];
  for (const cell of eachCell(xml)) {
    const match = BOOTH_LABEL_RE.exec(cell.label);
    // A fill colour is what distinguishes a booth from a text label; the
    // legend swatches are excluded because their labels are bare letters
    // with no number, which BOOTH_LABEL_RE rejects.
    if (!match || !styleValue(cell.style, "fillColor")) continue;
    const [, zone, number] = match;
    booths.push({
      code: cell.label,
      zone,
      number: Number(number),
      category: ZONE_CATEGORY[zone],
      x: cell.x,
      y: cell.y,
      w: cell.w,
      h: cell.h,
      rotation: cell.rotation,
      cx: cell.x + cell.w / 2,
      cy: cell.y + cell.h / 2,
    });
  }
  return booths;
}

export function parseLandmarks(xml) {
  const marks = [];
  for (const cell of eachCell(xml)) {
    const fill = styleValue(cell.style, "fillColor");
    const isEllipse = cell.style.includes("ellipse");
    let kind = null;
    if (isEllipse && fill === "#FF0000") kind = "power";
    else if (fill === "#e3c800" && cell.label === "Stage") kind = "stage";
    else if (/^Rest\s*Room$/i.test(cell.label)) kind = "restroom";
    if (!kind) continue;
    marks.push({
      kind,
      x: cell.x,
      y: cell.y,
      w: cell.w,
      h: cell.h,
      rotation: cell.rotation,
      label: cell.label || null,
    });
  }
  return marks;
}

export function computeAdjacency(booths) {
  const adjacency = {};
  const rejected = [];
  for (const b of booths) adjacency[b.code] = [];

  for (const a of booths) {
    // Zone F numbers sequentially rather than by parity, splits into clusters
    // hundreds of pixels apart, and every food truck type takes exactly one
    // cell. Pairing it would encode a convention nothing relies on.
    if (a.zone === "F") continue;
    for (const b of booths) {
      if (b.zone !== a.zone) continue;
      if (b.number - a.number !== 2) continue;
      const distance = Math.hypot(a.cx - b.cx, a.cy - b.cy);
      if (distance > ADJACENCY_MAX_DISTANCE) {
        rejected.push({
          pair: [a.code, b.code],
          distance: Number(distance.toFixed(1)),
        });
        continue;
      }
      adjacency[a.code].push(b.code);
      adjacency[b.code].push(a.code);
    }
  }

  for (const code of Object.keys(adjacency)) adjacency[code].sort();
  return { adjacency, rejected };
}
