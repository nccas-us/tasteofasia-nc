# Interactive Booth Map — Design

**Date:** 2026-09-01
**Status:** Approved, pending implementation plan
**Source artifact:** `docs/booth-map.drawio.xml`

## Problem

Vendors applying to Taste of Asia NC currently choose a *booth type* (a pricing
tier) but have no way to choose a *booth location*. The organizing team holds the
physical layout in a draw.io file that no one but an admin can see. Vendors
cannot tell which spots are near the stage, which back onto a path, or which are
still free.

This design adds an interactive booth map that renders the real layout, lets a
vendor request specific booths as part of their application, and shows which
booths are spoken for and by whom.

## Source data

`docs/booth-map.drawio.xml` (1.1 MB uncompressed draw.io XML) contains:

- A 643x862 PNG aerial of Moore Square, embedded as a base64 data URI, placed at
  `x=102 y=123` with width/height equal to its pixel dimensions — a 1:1 mapping
  between image pixels and diagram coordinates.
- 91 booth shapes, each labelled `<zone letter><number>`, carrying a fill color
  and often a `rotation` between 5 and 25 degrees so booths follow the park paths.
- 11 red ellipses marking power outlets, 2 yellow "Stage" shapes, one "Rest Room"
  text marker, and a legend.

### Zones

| Zone | Count | Numbers | Color | Cell size | Legend category |
|------|-------|---------|-------|-----------|-----------------|
| A | 26 | 1–23, 25, 27, 29 | `#d80073` | ~20x20 | Food Booth |
| B | 21 | 1–19, 21, 23 | `#1ba1e2` | ~20x20 | Food Booth |
| C | 10 | 1–10 | `#6a00ff` | ~20x20 | Bazaar/Merchandise/Exhibitor |
| D | 11 | 1–9, 11, 13 | `#FF9933` | 20x20 | Bazaar/Merchandise/Exhibitor |
| E | 11 | 1–9, 11, 13 | `#60a917` | 20x20 | Bazaar/Merchandise/Exhibitor |
| F | 12 | 1–12 | `#a20025` | 41x19 | Food Truck |

Numbering runs like street addresses: odd numbers along one side of a path, even
along the other. Zone F cells are drawn double-width because a food truck slot is
already 10x20 feet; zones A–E are single 10x10 foot cells.

Booth coordinates span `x` 134–705 and `y` 298–923, entirely inside the
background image rect, so the SVG viewBox is `102 123 643 862`.

## Decisions

Each of these was chosen over the alternatives listed.

### D1. Geometry lives in git; status lives in the database

A one-time import script parses the drawio XML and generates a TypeScript module
of booth geometry, committed to the repo. The database stores only booth *status*
and ownership.

The map layout is design data: it should be diffable, reviewable, and changed by
re-running a script and committing the result. Booth availability is runtime data
needing atomic updates and referential integrity. Putting coordinates in the
database would make every layout tweak a migration and hide design changes from
code review.

*Rejected:* coordinates in the `booths` table; parsing the drawio XML at runtime.

### D2. Vendors request booths during their application

The booth picker is a step in the existing vendor registration form. A selection
marks the booth `requested` — a soft hold, not a guarantee — and an admin
promotes it to `confirmed` when they accept the application.

This matches the existing "submission does not guarantee acceptance" wording on
`/vendors` and requires no new authentication: the vendor is already filling in
the form.

*Rejected:* picking after acceptance (adds a second round-trip for every vendor);
admin-assigns-only (drops the interactive requirement); hard first-come locking
(unvetted holds squat on prime booths with no cleanup path).

### D3. Booth choice is optional

A vendor with no location preference submits without one. Making it required
would block submissions over a preference, and would strand any vendor whose zone
happens to be full.

### D4. Zone is enforced against booth type

Zone categories are as confirmed by the organizers (the drawio legend has three
category labels against six zone swatches, so the mapping is not derivable from
the file alone):

| `booth_type` contains | Category | Selectable zones | Cells available |
|---|---|---|---|
| "Food Vendor Booth" | `food` | A, B | 47 |
| "Bazaar/Merchandise/Exhibitor Booth" | `bazaar` | C, D, E | 32 |
| "Food Truck" | `food_truck` | F | 12 |

Booths outside the vendor's category render at 15% opacity with
`pointer-events: none`.

### D5. A 10x20 foot booth in zones A–E requires two adjacent cells

Required cell count is derived from `booth_type`:

| Booth type | Cells |
|---|---|
| Food Vendor Booth (10x10) | 1 |
| Food Vendor Booth (10x20) | 2 adjacent |
| Bazaar/Merchandise/Exhibitor (10x10) | 1 |
| Bazaar/Merchandise/Exhibitor (10x20) | 2 adjacent |
| Food Truck (10x20) | 1 (F cells are already double-width) |
| Food Truck (larger than 10x20) | 1 |

Adjacency is **precomputed at import time**, not at runtime. Nearest-neighbour
spacing differs per zone (~22px in C/D/E, ~30px in A/B, ~50px in F against cell
widths of 20, 20, and 41), so no single distance threshold works globally. The
import script uses a per-zone threshold of 1.4x that zone's median
nearest-neighbour distance and writes an explicit `adjacent` array per booth. A
wrong pair is then corrected by editing generated data, not by changing an
algorithm.

**Adjacency never crosses a zone boundary.** Now that A and B are both `food`, a
two-cell selection could in principle straddle them, but the zones are physically
far apart: the closest A-to-B pair (A29-B1) is 60px, against a within-zone
spacing of ~30px and a cell width of 20px. The C/D/E clusters are 120-190px
apart. The per-zone threshold therefore excludes cross-zone pairs on distance
alone, and the import script additionally restricts adjacency to same-zone
booths so the guarantee holds even if the layout is later redrawn.

### D6. Only confirmed booths reveal a vendor name publicly

| Booth status | Public map | Admin map |
|---|---|---|
| `available` | "Available" | "Available" |
| `requested` | "Pending" — no name | Business name |
| `confirmed` | Business name | Business name |
| `blocked` | "Unavailable" | Reason |

An applicant who may later be rejected is never publicly listed as a vendor.

### D7. Vendor names appear in a side panel, not on the map

At 20x20px per booth in a 643x862 map, an inline vendor name is unreadable and
would overlap its neighbours. The map shows booth codes only; a scrollable side
panel pairs each taken booth with its vendor. Hovering or tapping a booth
highlights the matching row, and hovering a row highlights the booth.

## Data model

```sql
create table public.booths (
  code            text primary key,          -- 'A7'
  zone            text not null,             -- 'A'..'F'
  category        text not null,             -- food | bazaar | food_truck
  status          text not null default 'available',
                                             -- available | requested | confirmed | blocked
  blocked_reason  text,                      -- admin-only note, shown when status = 'blocked'
  application_id  uuid references public.vendor_applications(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index booths_application_id_idx on public.booths (application_id);
```

`vendor_applications` gains no column. A 10x20 vendor owns two `booths` rows
sharing one `application_id`, which is also how the admin view groups them, and
`on delete set null` releases booths automatically if an application is deleted.

Seeded once with 91 rows by `sql/create_booths.sql`, generated by the import
script and following the existing `sql/*.sql` convention in this repo.

### RLS

- Public: `select` allowed on `booths`.
- Public: no `insert`, `update`, or `delete`. All writes go through Server Actions
  using the service client.
- Admin: full access via the service client, gated by `requireAdmin()`.

The public map page is a Server Component that reads with the service client and
sanitizes rows before passing them to the client, so vendor names for
non-confirmed booths never cross the network. This avoids needing a database view
and matches how `lib/supabase/service.ts` is already used elsewhere.

## Claiming a booth

Reservation is a compare-and-swap, never a read-then-write:

```sql
update booths
   set status = 'requested', application_id = $1, updated_at = now()
 where code = any($2) and status = 'available'
returning code;
```

If fewer rows return than were requested, another vendor won the race.

Order of operations in `submitVendorApplication`:

1. Validate the form (including booth rules) with Zod.
2. Insert the `vendor_applications` row, returning its `id`.
3. Attempt the compare-and-swap claim for the selected codes.
4. If the claim is partial or empty, **roll the claim back** (release any codes
   won in step 3) and return success-with-warning: the application is saved, the
   booth is not.

The application is saved before the claim is attempted, so a lost race never
costs the vendor their submission. They re-pick from My Application. There is no
hold expiry to administer and no orphaned-lock cleanup job.

### Status transitions

| Trigger | Transition |
|---|---|
| Vendor submits with booths | `available` -> `requested` |
| Admin sets application `accepted` | `requested` -> `confirmed` |
| Admin sets application `rejected` | `requested`/`confirmed` -> `available` |
| Vendor edits selection in My Application | old -> `available`, new -> `requested` |
| Admin marks a booth unusable | any -> `blocked` |

## Rendering

A single inline SVG, `viewBox="102 123 643 862"`:

- `<image>` background at `x=102 y=123 width=643 height=862`, from
  `/images/booth-map-bg.png` (extracted from the drawio base64 at import time).
- One `<rect>` per booth, with `transform="rotate(deg, cx, cy)"` preserving the
  original rotation, and a `<text>` child holding the booth code.
- Landmark layer: power outlets, stages, restroom — decorative,
  `pointer-events: none`, `aria-hidden`.
- Pan/zoom via viewBox manipulation, with pinch support for mobile.

### Status appearance

| Status | Appearance |
|---|---|
| Available | Solid zone color, clickable |
| Selected by this vendor | `--brand-gold` `#F9A825` fill, thick `--brand-ink` outline |
| Requested by another | Zone color at 35% opacity, diagonal hatch pattern |
| Confirmed | Solid `--brand-ink` grey, not clickable |
| Blocked | Grey with a cross-hatch |
| Wrong zone for this vendor | 15% opacity, `pointer-events: none` |

Status is carried by outline weight and hatch fill as well as hue. With six zone
colors already in use, hue alone cannot also encode status legibly, and hatching
keeps the map readable for colorblind vendors.

### Accessibility

Each booth `<rect>` is focusable with an `aria-label` of the form "Booth A7, Food
Booth, available". The side panel is a real list and is keyboard-navigable,
giving a non-visual path to the same information and the same selection actions.
The map is `role="application"` with instructions in an adjacent
visually-hidden paragraph.

## Files

| Path | Purpose |
|---|---|
| `scripts/import-booth-map.mjs` | One-time: parse drawio, emit geometry + seed SQL + PNG |
| `lib/booth-map/geometry.ts` | Generated. Booth coords, rotation, adjacency, landmarks |
| `lib/booth-map/rules.ts` | booth_type -> category, cell count, adjacency validation |
| `lib/validators/booth.ts` | Zod schema for booth selection |
| `lib/actions/booth.ts` | `claimBooths`, `releaseBooths`, `adminAssignBooth` |
| `components/booth-map/booth-map.tsx` | Client: the SVG, pan/zoom, hover, selection |
| `components/booth-map/booth-list.tsx` | Side panel, cross-highlights with the map |
| `components/booth-map/booth-picker.tsx` | Selection rules + hidden form input |
| `app/booth-map/page.tsx` | Public read-only browse view |
| `app/admin/booths/page.tsx` | Admin overview and assignment |
| `sql/create_booths.sql` | Generated table + RLS + 91 seed rows |
| `public/images/booth-map-bg.png` | Extracted aerial (809 KB) |

Modified: `lib/constants.ts` (nav children), `components/site/header.tsx`
(dropdown), `lib/validators/vendor.ts` (booth_codes), `lib/actions/vendor.ts`
(claim on submit), `lib/actions/admin.ts` (status-driven transitions),
`components/forms/vendor-form.tsx` and `vendor-edit-form.tsx` (picker step),
`lib/email/send-confirmation.ts` (booth codes in confirmation).

`rules.ts` is shared between client and server deliberately: the same zone,
count, and adjacency checks give instant feedback in the browser and are re-run
in the Server Action, so a hand-crafted POST cannot claim a booth in the wrong
zone.

## Navigation

`NAV_LINKS` entries gain an optional `children` array. `header.tsx` renders a
dropdown for entries that have one (using the already-installed but currently
unused `components/ui/navigation-menu.tsx`) and a nested group in the mobile
sheet. Entries without `children` render exactly as they do today.

```
Vendors
  |- Vendor Info          /vendors
  |- Vendor Application   /vendor-registration
  |- Booth Map            /booth-map
```

## Out of scope

Deliberately excluded, each a real feature that this problem does not require:

- **Realtime subscriptions.** Page-load freshness is adequate for 91 booths, and
  the compare-and-swap already makes a stale view safe rather than merely unlikely.
- **Soft-hold expiry timers.** Requires a scheduled job and a policy decision
  about hold duration; admin review already bounds how long a request stands.
- **Drag-to-rearrange admin map editor.** The layout is authored in draw.io.
- **Runtime drawio parsing.** See D1.
- **Per-booth pricing.** Price comes from `booth_type`, which already works.

## Verification

This repo has no test framework (`package.json` defines only `lint`), so this
feature is verified the way the rest of the codebase is:

- `npx tsc --noEmit` and `npm run lint` clean.
- Manual browser pass: public map renders 91 booths over the aerial at correct
  positions and rotations; zone filtering matches booth type; adjacency rejects
  non-adjacent pairs; side panel cross-highlighting works both directions;
  pan/zoom usable on a narrow viewport.
- Concurrency check: two browsers requesting the same booth — one succeeds, the
  other gets the re-pick message and still has its application saved.
- Confirming that a `requested` booth shows no name in a logged-out browser.

Introducing a test runner is a larger change than this feature warrants and is
not proposed here.
