import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseBooths,
  parseLandmarks,
  computeAdjacency,
  decodeLabel,
  ADJACENCY_MAX_DISTANCE,
} from "./parse.mjs";

const FIXTURE = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile><diagram><mxGraphModel><root>
  <mxCell id="0" />
  <mxCell id="bg" style="shape=image;image=data:image/png,AAAA;" value="" vertex="1">
    <mxGeometry height="862" width="643" x="102" y="123" as="geometry" />
  </mxCell>
  <mxCell id="a15" style="whiteSpace=wrap;html=1;rotation=5;fillColor=#d80073;" value="&lt;font style=&quot;font-size: 8px;&quot;&gt;A15&lt;/font&gt;" vertex="1">
    <mxGeometry height="20" width="20" x="134" y="582.8" as="geometry" />
  </mxCell>
  <mxCell id="a16" style="whiteSpace=wrap;html=1;fillColor=#d80073;" value="A16" vertex="1">
    <mxGeometry height="20" width="20" x="168.8" y="545.1" as="geometry" />
  </mxCell>
  <mxCell id="a17" style="whiteSpace=wrap;html=1;fillColor=#d80073;" value="A17" vertex="1">
    <mxGeometry height="20" width="20" x="135" y="542.8" as="geometry" />
  </mxCell>
  <mxCell id="c1" style="whiteSpace=wrap;html=1;fillColor=#6a00ff;" value="C1" vertex="1">
    <mxGeometry height="20" width="20" x="300" y="300" as="geometry" />
  </mxCell>
  <mxCell id="c3" style="whiteSpace=wrap;html=1;fillColor=#6a00ff;" value="C3" vertex="1">
    <mxGeometry height="20" width="20" x="300" y="322" as="geometry" />
  </mxCell>
  <mxCell id="f1" style="rounded=0;fillColor=#a20025;" value="F1" vertex="1">
    <mxGeometry height="18.94" width="41.03" x="600" y="700" as="geometry" />
  </mxCell>
  <mxCell id="f3" style="rounded=0;fillColor=#a20025;" value="F3" vertex="1">
    <mxGeometry height="18.94" width="41.03" x="600" y="722" as="geometry" />
  </mxCell>
  <mxCell id="pw" style="ellipse;fillColor=#FF0000;" value="" vertex="1">
    <mxGeometry height="18.71" width="18.71" x="400" y="400" as="geometry" />
  </mxCell>
  <mxCell id="st" style="rounded=0;rotation=-40;fillColor=#e3c800;" value="Stage" vertex="1">
    <mxGeometry height="40" width="80" x="250" y="450" as="geometry" />
  </mxCell>
  <mxCell id="lg" style="text;html=1;fillColor=none;" value="Legend" vertex="1">
    <mxGeometry height="30" width="60" x="10" y="10" as="geometry" />
  </mxCell>
</root></mxGraphModel></diagram></mxfile>`;

test("parses booth code, zone and number from an HTML-wrapped label", () => {
  const booths = parseBooths(FIXTURE);
  const a15 = booths.find((b) => b.code === "A15");
  assert.equal(a15.zone, "A");
  assert.equal(a15.number, 15);
});

test("computes centre coordinates and keeps rotation", () => {
  const a15 = parseBooths(FIXTURE).find((b) => b.code === "A15");
  assert.equal(a15.cx, 144);
  assert.equal(a15.cy, 592.8);
  assert.equal(a15.rotation, 5);
});

test("defaults rotation to zero when the style omits it", () => {
  const a17 = parseBooths(FIXTURE).find((b) => b.code === "A17");
  assert.equal(a17.rotation, 0);
});

test("ignores the background image, legend text and landmark shapes", () => {
  const codes = parseBooths(FIXTURE).map((b) => b.code).sort();
  assert.deepEqual(codes, ["A15", "A16", "A17", "C1", "C3", "F1", "F3"]);
});

test("assigns categories per the organizers: A and B food, C D E bazaar, F truck", () => {
  const booths = parseBooths(FIXTURE);
  const by = (c) => booths.find((b) => b.code === c).category;
  assert.equal(by("A15"), "food");
  assert.equal(by("C1"), "bazaar");
  assert.equal(by("F1"), "food_truck");
});

test("pairs same-parity neighbours two apart in number", () => {
  const { adjacency } = computeAdjacency(parseBooths(FIXTURE));
  assert.deepEqual(adjacency.C1, ["C3"]);
  assert.deepEqual(adjacency.C3, ["C1"]);
});

test("never pairs across a path: A15 and A17 are neighbours, A16 is not", () => {
  const { adjacency } = computeAdjacency(parseBooths(FIXTURE));
  // A15-A17 is 40.0px apart; A15-A16 is only 33.9px. Distance alone would
  // wrongly prefer A16. Parity is what separates them.
  assert.deepEqual(adjacency.A15, ["A17"]);
  assert.ok(!adjacency.A15.includes("A16"));
});

test("excludes zone F from adjacency entirely", () => {
  const { adjacency } = computeAdjacency(parseBooths(FIXTURE));
  assert.deepEqual(adjacency.F1, []);
  assert.deepEqual(adjacency.F3, []);
});

test("rejects same-parity pairs beyond the distance cap and reports them", () => {
  const booths = parseBooths(FIXTURE).filter((b) => b.zone === "C");
  booths[1].cx = booths[0].cx + ADJACENCY_MAX_DISTANCE + 10;
  booths[1].cy = booths[0].cy;
  const { adjacency, rejected } = computeAdjacency(booths);
  assert.deepEqual(adjacency.C1, []);
  assert.equal(rejected.length, 1);
  assert.deepEqual(rejected[0].pair, ["C1", "C3"]);
});

test("adjacency is never cross-zone", () => {
  const { adjacency } = computeAdjacency(parseBooths(FIXTURE));
  for (const [code, neighbours] of Object.entries(adjacency)) {
    for (const n of neighbours) {
      assert.equal(code[0], n[0], `${code} paired with ${n} across zones`);
    }
  }
});

test("parses landmarks and classifies them by shape and colour", () => {
  const marks = parseLandmarks(FIXTURE);
  assert.equal(marks.filter((m) => m.kind === "power").length, 1);
  const stage = marks.find((m) => m.kind === "stage");
  assert.equal(stage.rotation, -40);
  assert.equal(stage.label, "Stage");
});

test("decodeLabel handles double-encoded HTML (XML layer then HTML layer)", () => {
  const doubleEncoded = "&lt;font style=&quot;...&quot;&gt;&lt;b&gt;Rest&amp;nbsp;&lt;/b&gt;&lt;/font&gt;&lt;div&gt;&lt;font style=&quot;...&quot;&gt;&lt;b&gt;Room&lt;/b&gt;&lt;/font&gt;&lt;/div&gt;";
  assert.equal(decodeLabel(doubleEncoded), "Rest Room");
});

test("parses the real double-encoded restroom landmark", () => {
  const doubleEncoded = "&lt;font style=&quot;...&quot;&gt;&lt;b&gt;Rest&amp;nbsp;&lt;/b&gt;&lt;/font&gt;&lt;div&gt;&lt;font style=&quot;...&quot;&gt;&lt;b&gt;Room&lt;/b&gt;&lt;/font&gt;&lt;/div&gt;";
  const fixture = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile><diagram><mxGraphModel><root>
  <mxCell id="0" />
  <mxCell id="r1" style="text;html=1;fillColor=none;" value="${doubleEncoded}" vertex="1">
    <mxGeometry height="30" width="60" x="10" y="10" as="geometry" />
  </mxCell>
</root></mxGraphModel></diagram></mxfile>`;
  const marks = parseLandmarks(fixture);
  assert.equal(marks.length, 1);
  assert.equal(marks[0].kind, "restroom");
  assert.equal(marks[0].label, "Rest Room");
});

test("strip HTML tags with empty string to preserve word boundaries (no double spaces)", () => {
  const legend = "&lt;span style=&quot;color: rgb(31, 41, 55); text-align: start; background-color: rgba(255, 255, 255, 0.45);&quot;&gt;&lt;font style=&quot;font-size: 12px;&quot; face=&quot;Helvetica&quot;&gt;&lt;b style=&quot;&quot;&gt;Bazaar/Merchandise&lt;/b&gt;&lt;/font&gt;&lt;/span&gt;&lt;div&gt;&lt;span style=&quot;color: rgb(31, 41, 55); text-align: start; background-color: rgba(255, 255, 255, 0.45);&quot;&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;&lt;b style=&quot;&quot;&gt;/Exhibitor Booth&lt;/b&gt;&lt;/font&gt;&lt;/span&gt;&lt;/div&gt;";
  const decoded = decodeLabel(legend);
  assert.equal(decoded, "Bazaar/Merchandise/Exhibitor Booth");
  // Verify no spurious internal double space (which would occur if tags were replaced with spaces)
  assert.ok(!decoded.includes("  "));
});
