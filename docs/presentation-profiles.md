# Shared presentation profiles (D8)

`crates/acad-cmd/resources/profiles.json` is the canonical, build-validated
schema 2 catalog. Stable IDs remain `frozen` and `modern`, preserving browser storage
values. Generated `ProfileId` values select `Session::apply_profile`; native,
API and wasm/browser adapters use that same path.

The evidenced behavior is presentation: `frozen` selects the existing PC 16
palette, and `modern` selects ACI 256. The catalog preserves the existing
green/red badge-dot tones through the browser consumer. Exact English chooser, badge and mode
message wording is recovered from the prior browser controls, including
“Modernized (concept)”. Those six entries and their Ukrainian translations
live in the shared message catalog. “Concept” does not promise additional
geometry policies. Neither profile changes geometry limits, input bindings,
menu commands, fonts, drawing headers or file formats.

Modernized also selects `menu_cursor: "outline"`; Faithful selects `"none"`.
The shared Rust renderer draws a one-pixel cyan rectangle around the hovered
screen-menu row, including GO and NEXT. The host pointer is hidden only while
that box is visible. The rectangle follows the existing click hit test, page
and viewport size, ignores blank rows, and clears on pointer exit. Reports and
the startup Main Menu do not show it. Palette overrides do not change this
profile policy. Desktop, browser and API frame captures share the renderer;
drawing-only exports do not include the box.

This is a P-CAD-inspired addition requested for Modernized, not an assertion
about AutoCAD 1.4. The [PC-CARDS September 1986 manual, p. 2-10](https://www.bitsavers.org/pdf/p-cad/1986/000-0052-06_PC_CARDS_Printed_Circuit_Board_Layout_Users_Manual_Sep86.pdf)
describes the cursor changing into a box over the right command menu. Its
exact pixels and colour are not claimed as a reconstruction.

Native launch accepts `acad --mode frozen|modern`; default launch remains
Faithful with PC 16 and English. An explicit `--palette pc16|aci256` overrides
the chosen preset, independent of argument order. The typed app API accepts
`{"method":"set_mode","params":{"id":"modern"}}`. API/wasm state exposes
`mode` and the separate current `palette`. Unknown/case-mismatched profile IDs
return an error and preserve all session state, including status.

The existing browser mode chooser reads resolved titles, badges and status
messages from `AutoCadSession::presentation_profiles()`. Locale switching
re-renders these labels, including Faithful Ukrainian, independently of the
selected profile or current palette. Focused locale, mode and palette choosers
retain native select keyboard navigation without forwarding keys into CAD input.

Applying a preset changes its ID, menu cursor policy and current rendering palette. Selecting
a palette manually keeps the selected profile ID; the palette chooser shows
the actual current palette. Browser startup restores `autocaded.mode` first,
then `autocaded.palette` as a separate manual override. Explicitly selecting a
profile removes the prior saved manual override. New, open, dropped-open and
Main Menu adopt routes preserve profile, locale and any manual palette override.
Wasm keeps the SVG export font library on the same palette as Session rendering.

The resource rejects duplicate object fields/IDs, unknown fields/IDs/palettes/badge tones,
missing provenance, unsupported schema versions, invalid counts/budget excess,
and unresolved/parameterized or untranslated message references. Data adds no
runtime JSON policy interpreter. Tests cover schema fixtures, exact English,
Ukrainian resolution, atomic rejection, pending input/undo/view/document bytes,
scripts/macros/resources, replacement routes and actual browser handlers.
Native/browser visual legibility and narrow-screen layout remain the D10 gate.
