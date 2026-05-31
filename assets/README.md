# Redwood Assets

This folder keeps local assets used by the unofficial Redwood-inspired HTML/CSS kit.

## Canonical Folders

- `redwood/`: Oracle and Redwood brand assets.
- `textures/`: reusable strips, header textures, and decorative texture pieces.
- `avatars/`: avatar backgrounds and generated avatar textures.
- `backgrounds/`: larger illustrative or photographic backgrounds.
- `icons/`: exported local SVG icons, when inline SVG is not enough.
- `states/`: small state or breakpoint captures reserved for future refinement.
- `Oracle Sans Font/`: local Oracle Sans font files kept in their original folder name for compatibility.

The root of this folder should stay limited to this README and canonical subfolders. New downloads should be moved into the canonical folders before they are referenced by CSS or snippets.

## Current Local Assets

- `redwood/logo.svg`: used by `design-system/index.html`.
- `textures/header-texture.png`: used by Page Header, Welcome Banner, and Film Strip textured previews.
- `textures/header-color-strip-neutral.png`: used by `.rds-header-strip`.
- `textures/header-color-strip.png`: used by `.rds-header-strip--color`.
- `textures/color-strip-01.png`: preserved Figma `Color Strip 1` export for future exact strip variants.
- `textures/bottom-texture-left.png`: used by Welcome Banner, Data Visualization textured fallback, and Film Strip pattern previews.
- `textures/bottom-texture-right.png`: used by Welcome Banner, Data Visualization textured fallback, and Film Strip pattern previews.
- `textures/pattern-left.png`: exported Foundation/Toolkit bottom pattern used by `.rds-texture-band--patterns`.
- `textures/pattern-right.png`: exported Foundation/Toolkit bottom pattern used by `.rds-texture-band--patterns`.
- `textures/page-header-texture-01.png` through `textures/page-header-texture-06.png`: exported header texture variants used by `.rds-page-header--texture-1` through `.rds-page-header--texture-6`.
- `backgrounds/background-light.png`: used by `.rds-page-header--background-light` and the base `.rds-texture-band`.
- `backgrounds/theme-light.png`: used by `.rds-page-header--theme-light` and `.rds-texture-band--light`.
- `backgrounds/theme-light-alt.png`: used by `.rds-texture-band--light-alt` and `.rds-texture-band--split`.
- `backgrounds/theme-dark.png`: used by `.rds-page-header--theme-dark` and `.rds-texture-band--dark`.
- `avatars/avatar-neutral-bg.png`: used by `.rds-avatar--texture`, avatar snippets, and Hierarchy Card media.
- `avatars/avatar-gray.png`: used by `.rds-avatar--gray`.
- `avatars/avatar-green.png`: used by `.rds-avatar--green`.
- `avatars/avatar-lilac.png`: used by `.rds-avatar--lilac`.
- `avatars/avatar-pink.png`: used by `.rds-avatar--pink`.
- `avatars/avatar-purple.png`: used by `.rds-avatar--purple`.
- `states/breakpoint-lg-theme-light-state-active.png`: reserved for future component-state refinement.
- `states/breakpoint-lg-theme-light-state-enabled.png`: reserved for future component-state refinement.
- `states/breakpoint-lg-theme-light-state-hover.png`: reserved for future component-state refinement.
- `Oracle Sans Font/*.ttf`

## Organized Downloaded Exports

The latest downloaded Figma exports were moved out of the root of `assets/` and renamed into predictable canonical paths. The original Figma export names are recorded here for traceability.

- Header variants:
  - `Color Strip 1.png` -> `textures/color-strip-01.png`: preserved for future exact strip variants
  - `Texture 1.png` -> `textures/page-header-texture-01.png`: `.rds-page-header--texture-1`
  - `Texture 2.png` -> `textures/page-header-texture-02.png`: `.rds-page-header--texture-2`
  - `Design=Texture 3.png` -> `textures/page-header-texture-03.png`: `.rds-page-header--texture-3`
  - `Texture 4.png` -> `textures/page-header-texture-04.png`: `.rds-page-header--texture-4`
  - `Design=Texture 5.png` -> `textures/page-header-texture-05.png`: `.rds-page-header--texture-5`
  - `Texture 6.png` -> `textures/page-header-texture-06.png`: `.rds-page-header--texture-6`
  - `Background_Light.png` -> `backgrounds/background-light.png`: `.rds-page-header--background-light` and the base `.rds-texture-band`
  - `Theme=Light.png` -> `backgrounds/theme-light.png`: `.rds-page-header--theme-light` and `.rds-texture-band--light`
  - `Theme=Light (1).png` -> `backgrounds/theme-light-alt.png`: `.rds-texture-band--light-alt` and `.rds-texture-band--split`
  - `Theme=Dark.png` -> `backgrounds/theme-dark.png`: `.rds-page-header--theme-dark` and `.rds-texture-band--dark`
- Avatar/profile textures:
  - `Gray.png` -> `avatars/avatar-gray.png`: `.rds-avatar--gray`
  - `Green.png` -> `avatars/avatar-green.png`: `.rds-avatar--green`
  - `Lilac.png` -> `avatars/avatar-lilac.png`: `.rds-avatar--lilac`
  - `Pink.png` -> `avatars/avatar-pink.png`: `.rds-avatar--pink`
  - `Purple.png` -> `avatars/avatar-purple.png`: `.rds-avatar--purple`
- State assets kept for future component-state refinement:
  - `Breakpoint=LG, Theme=Light, State=Active.png` -> `states/breakpoint-lg-theme-light-state-active.png`
  - `Breakpoint=LG, Theme=Light, State=Enabled.png` -> `states/breakpoint-lg-theme-light-state-enabled.png`
  - `Breakpoint=LG, Theme=Light, State=Hover.png` -> `states/breakpoint-lg-theme-light-state-hover.png`
- Bottom patterns:
  - `left pattern.png` -> `textures/pattern-left.png`: `.rds-texture-band--patterns`
  - `right pattern@2x.png` -> `textures/pattern-right.png`: `.rds-texture-band--patterns`

See `../../docs/rds-assets-audit.md` for the full repository audit, fallback decisions, and Figma export gaps.

## Figma Asset Inventory

Inspected from `RDS Toolkit 24C Community` on 2026-05-30:

- `Page Header`: `Color Strip`, `Avatar Texture 8`, and template header `Texture 1`.
- `Avatar`: `Avatar Texture 1..8` plus a `Dev Tools (Pebble) 1` green variant.
- `Welcome Banner`: `Journey Headers Abstract FINAL_1..8`, `Color Strip 1`, template `Texture 1`, `left pattern`, and `right pattern`.
- `Film Strip`: `Color Strip 1`, template `Texture 1`, `left pattern`, and `right pattern`.
- `Data Visualization`: `Color Strip 1`, template `Texture 2`, `left pattern`, and `right pattern`.
- `Profile Card`: `Avatar Texture 8`, `Color Strip 1`, template `Texture 1`, `left pattern`, and `right pattern`.

Validated again in `RDS Foundations Community` / `Colors` on 2026-05-30:

- The referenced node `11996:4759` is the `right pattern` rectangle.
- The ancestor frame `Template Bottom Texture` uses `left pattern` at 480x360 and `right pattern` at 268x360.
- The same bottom pattern treatment repeats across the light/dark Colors boards.

Most inspected image fills are repeated instances of the same small set of textures. The local files now cover the current demo header, color strips, avatar neutral background, bottom texture pieces, organized `page-header-texture-01..06` variants, light/dark background bands, exact `left pattern` / `right pattern` bottom fills, Data Visualization fallback textures, and Film Strip fallback previews. The main missing exports are the full `Journey Headers Abstract FINAL_1..8` welcome banner illustrations and the full numbered `Avatar Texture 1..8` set beyond the currently downloaded color variants.

## Export Naming Targets

Use these names when the remaining Figma image fills are exported:

- `backgrounds/journey-header-abstract-01.png` through `backgrounds/journey-header-abstract-08.png`
- `avatars/avatar-texture-01.png` through `avatars/avatar-texture-08.png`
- `avatars/avatar-texture-dev-tools-pebble.png`
- `textures/page-header-texture-01.png` through `textures/page-header-texture-06.png`
- `textures/template-texture-01.png`
- `textures/template-texture-02.png`
- `textures/pattern-left.png` and `textures/pattern-right.png` are now present.
