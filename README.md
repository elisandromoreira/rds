# Redwood-Inspired HTML/CSS Kit

This is an alternative, simplified, and unofficial HTML/CSS kit inspired by Oracle Redwood.

It is **not** the official Oracle Redwood Design System, does **not** claim full compliance with Oracle Redwood guidelines, and should not be used as proof that a product follows Oracle Redwood 100%. For production work that requires strict Oracle Redwood compliance, validate against the official Oracle Redwood guidance and assets.

This kit was adapted from:

- RDS Foundations Community: colors, typography, effects
- RDS Toolkit 24C Community: Button, form controls, surface components, navigation/layout, data display, overlays, feedback, advanced workspace components, and asset patterns

Open `index.html` in a browser to view the reference page. The package has no required framework dependency.

## Status and Scope

The goal is practical reuse: static tokens, components, snippets, and examples that approximate Redwood patterns for HTML/CSS projects. Some values were extracted from Figma, while others were adapted for browser behavior, responsive layout, available assets, and implementation simplicity.

Use this as a starting point or internal reference, not as a canonical Oracle design system distribution.

## Install by Copying

Copy the `design-system/` folder into your project. It is self-contained:

- `assets/`: local fonts, textures, avatar backgrounds, patterns, icons, and state captures
- `css/`: reusable stylesheet layers
- `js/`: optional progressive enhancement
- `components/`: standalone HTML snippets

The CSS references organized internal paths like `assets/textures/...`, `assets/backgrounds/...`, and `assets/avatars/...`, so moving or copying `design-system/` as a single folder keeps image and font URLs intact.

Use the single aggregate stylesheet for the simplest setup:

```html
<link rel="stylesheet" href="design-system/css/rds.css">
<script src="design-system/js/components.js" defer></script>
```

Or import the layers manually if your app needs tighter control:

```html
<link rel="stylesheet" href="design-system/css/fonts.css">
<link rel="stylesheet" href="design-system/css/tokens.css">
<link rel="stylesheet" href="design-system/css/typography.css">
<link rel="stylesheet" href="design-system/css/effects.css">
<link rel="stylesheet" href="design-system/css/components.css">
```

`js/components.js` is optional. It currently enhances the custom Selector by updating the selected summary, `aria-selected`, and `data-value`.

## Basic Usage

Compose components with prefixed `rds-` classes in plain HTML:

```html
<button class="rds-button rds-button--cta">Create</button>

<article class="rds-card rds-card--interactive">
  <header class="rds-card__header">
    <h3 class="rds-card__title">Service request</h3>
    <p class="rds-card__meta">Updated today</p>
  </header>
  <p class="rds-card__body">Review the latest customer escalation.</p>
</article>
```

Wrap any subtree with `data-theme="dark"` to use the dark token aliases where supported:

```html
<section data-theme="dark">
  <button class="rds-button">Dark theme button</button>
</section>
```

## Package Notes

`package.json` is included for projects that want to track this folder as a local package or serve it during development. It is marked `private` because this extraction still depends on local asset review and should be treated as an internal package until licensing, Figma export gaps, and visual QA are finalized.

The aggregate `css/rds.css` uses CSS `@import` so consumers can use one `<link>` without a build step. If a project needs a physical bundled CSS file later, generate it in that consuming project's build pipeline.

## Structure

- `css/fonts.css`: local Oracle Sans font faces
- `css/tokens.css`: semantic color, expanded palette, DVT, radius, spacing, and font tokens
- `css/typography.css`: text style utilities mapped from Figma
- `css/effects.css`: box shadow utilities mapped from Figma effects
- `css/components.css`: reusable component classes
- `css/rds.css`: aggregate stylesheet that imports the reusable CSS layers
- `css/docs.css`: documentation page layout styles
- `js/components.js`: optional behavior for interactive HTML-only components
- `assets/README.md`: local asset inventory, canonical folder names, and pending Figma exports
- `components/button.html`: standalone Button snippets
- `components/input.html`: Input, Textarea, Select, and File Picker snippets
- `components/checkbox.html`: Checkbox Set snippets
- `components/radio.html`: Radio Set snippets
- `components/switch.html`: Switch snippets
- `components/card.html`: Card snippets
- `components/badge.html`: Badge snippets
- `components/avatar.html`: Avatar snippets
- `components/chip.html`: Skill Chip and Smart Chip snippets
- `components/message-banner.html`: Message Banner snippets
- `components/empty-state.html`: Empty State snippets
- `components/tooltip.html`: Tooltip snippet
- `components/page-header.html`: Page Header snippet
- `components/tab-bar.html`: Tab Bar snippet
- `components/drawer.html`: Drawer snippet
- `components/in-app-navigation.html`: In App Navigation snippet
- `components/foldout-layout.html`: Foldout Layout snippet
- `components/section.html`: Section snippet
- `components/collection-container.html`: Collection Container + Toolbar snippet
- `components/table.html`: Table snippet
- `components/data-grid.html`: Data Grid snippet
- `components/list-view.html`: List View snippet
- `components/expandable-list-item.html`: Expandable List Item snippet
- `components/tree-view.html`: Tree View snippet
- `components/activity-list.html`: Activity List snippet
- `components/timeline.html`: Timeline snippet
- `components/dialog.html`: Dialog + Scrim snippet
- `components/toast.html`: Toast Message + Toast Shell snippet
- `components/smart-search.html`: Smart Search snippet
- `components/item-overview.html`: Item Overview snippet
- `components/welcome-banner.html`: Welcome Banner snippet
- `components/calendar.html`: Calendar snippet
- `components/gauge.html`: Gauge and meter snippets
- `components/scoreboard-card.html`: Scoreboard Card snippet
- `components/data-visualization.html`: Data Visualization snippet
- `components/collection-detail.html`: Collection Detail snippet
- `components/information-organizer.html`: Information Organizer snippet
- `components/hierarchy-card.html`: Hierarchy Card snippet
- `components/conveyor.html`: Conveyor snippet
- `components/film-strip.html`: Film Strip snippet
- `components/indexer.html`: Indexer snippet
- `components/asset-patterns.html`: header texture, texture band, and avatar texture snippets

## Button Classes

- Base: `.rds-button`
- Styles: `.rds-button--cta`, `.rds-button--outline`, `.rds-button--borderless`, `.rds-button--ghost`, `.rds-button--destructive`
- Sizes: `.rds-button--lg`, `.rds-button--sm`, `.rds-button--xs`
- Icon anatomy: `.rds-button__icon`
- Icon-only: `.rds-button--icon-only` with an accessible `aria-label`
- Toggle group: `.rds-toggle-button-group` plus `.rds-toggle-button` and `aria-pressed`
- Dark theme: wrap any section with `data-theme="dark"`

Icons should be inline SVGs or local SVG assets that inherit `currentColor`.

## Asset Paths

- Brand assets: `assets/redwood/`
- Reusable textures and strips: `assets/textures/`
- Avatar textures: `assets/avatars/`
- Larger banner/background exports: `assets/backgrounds/`
- Optional exported icons: `assets/icons/`
- State or breakpoint captures reserved for refinement: `assets/states/`

Root-level files in `assets/` are legacy compatibility copies only. New downloads should be moved into the organized folders before CSS or snippets reference them.

## Asset-Aware Variants

- Header strip: `.rds-header-strip` uses the neutral strip; add `.rds-header-strip--color` for the color strip asset.
- Page Header texture variants: `.rds-page-header--texture-1` through `.rds-page-header--texture-6`, `.rds-page-header--background-light`, `.rds-page-header--theme-light`, and `.rds-page-header--theme-dark`.
- Texture bands: `.rds-texture-band`, `.rds-texture-band--light`, `.rds-texture-band--light-alt`, `.rds-texture-band--dark`, `.rds-texture-band--split`, and `.rds-texture-band--patterns` for footer-adjacent white sections.
- Avatar: `.rds-avatar--texture` uses `assets/avatars/avatar-neutral-bg.png`; `.rds-avatar--gray`, `.rds-avatar--green`, `.rds-avatar--lilac`, `.rds-avatar--pink`, and `.rds-avatar--purple` use the downloaded avatar textures.
- Welcome Banner: `.rds-welcome-banner` uses the local header texture plus left/right bottom textures.
- Data Visualization: `.rds-data-viz--textured` adds the local bottom texture assets as a fallback until the Figma `Texture 2` export is available.
- Film Strip: `.rds-film-strip__preview--texture` and `.rds-film-strip__preview--pattern` use local texture fallbacks for preview thumbnails.

See `../docs/rds-assets-audit.md` for the current asset audit and Figma export gaps when working in this repository. Copied packages can rely on `assets/README.md` for the portable inventory.

## Demo Coverage

The reference page currently includes examples for:

- foundations and typography
- buttons
- form controls
- simple components
- navigation and layout
- lists and tables
- overlays and feedback
- advanced components
- asset patterns

Each implemented component also has a standalone snippet in `components/`.

## Form Classes

- Field structure: `.rds-field`, `.rds-label`, `.rds-helper-text`, `.rds-required`
- Text controls: `.rds-input`, `.rds-textarea`, `.rds-select`
- Custom selector: `.rds-selector`, `.rds-selector__summary`, `.rds-selector__menu`, `.rds-selector__option`
- Custom selector behavior: include `js/components.js` to update the visible summary, `aria-selected`, and `data-value`
- Validation: `.rds-field--error` or `aria-invalid="true"`
- Choices: `.rds-choice`, `.rds-choice__input`, `.rds-choice-group`
- Switch: `.rds-switch`, `.rds-switch__input`
- Slider: `.rds-slider`, `.rds-slider__input`
- File Picker: `.rds-file-picker`, `.rds-file-picker__input`
- Dark theme: wrap any section with `data-theme="dark"`

## Simple Component Classes

- Card: `.rds-card`, `.rds-card--interactive`, `.rds-card__header`, `.rds-card__title`, `.rds-card__meta`, `.rds-card__body`, `.rds-card__footer`
- Badge: `.rds-badge`, `.rds-badge--info`, `.rds-badge--success`, `.rds-badge--warning`, `.rds-badge--danger`
- Avatar: `.rds-avatar`, `.rds-avatar--sm`, `.rds-avatar--lg`, `.rds-avatar--texture`, `.rds-avatar--gray`, `.rds-avatar--green`, `.rds-avatar--lilac`, `.rds-avatar--pink`, `.rds-avatar--purple`
- Chips: `.rds-chip`, `.rds-chip--skill`, `.rds-chip--smart`, `.rds-chip__icon`
- Tooltip: `.rds-tooltip`, `.rds-tooltip__content`
- Message Banner: `.rds-message-banner`, `.rds-message-banner--success`, `.rds-message-banner--warning`, `.rds-message-banner--danger`
- Empty State: `.rds-empty-state`, `.rds-empty-state__icon`, `.rds-empty-state__title`, `.rds-empty-state__body`

## Navigation and Layout Classes

- Page Header: `.rds-header-strip`, `.rds-header-strip--color`, `.rds-page-header`, `.rds-page-header--compact`, `.rds-page-header--texture-1` through `.rds-page-header--texture-6`, `.rds-page-header--background-light`, `.rds-page-header--theme-light`, `.rds-page-header--theme-dark`, `.rds-page-header__content`, `.rds-page-header__eyebrow`, `.rds-page-header__title`, `.rds-page-header__body`, `.rds-page-header__actions`
- Tab Bar: `.rds-tab-bar`, `.rds-tab` with `role="tab"` and `aria-selected`
- Drawer: `.rds-drawer-shell`, `.rds-drawer-shell__content`, `.rds-drawer`, `.rds-drawer--start`, `.rds-drawer--general`, `.rds-drawer--bottom`, `.rds-drawer__header`, `.rds-drawer__title`, `.rds-drawer__body`, `.rds-drawer__footer`
- Anchor Navigation: `.rds-anchor-nav`, `.rds-anchor-nav__link`
- In App Navigation: `.rds-app-nav`, `.rds-app-nav__section`, `.rds-app-nav__label`, `.rds-app-nav__link`, `.rds-app-nav__icon`, `.rds-app-nav__meta`
- Foldout Layout: `.rds-foldout-layout`, `.rds-foldout-layout__panel`, `.rds-foldout-layout__content`
- Section: `.rds-section`, `.rds-section__header`, `.rds-section__title`, `.rds-section__body`, `.rds-section__actions`
- Texture Band: `.rds-texture-band`, `.rds-texture-band--light`, `.rds-texture-band--light-alt`, `.rds-texture-band--dark`, `.rds-texture-band--split`, `.rds-texture-band--patterns`, `.rds-texture-band__content`, `.rds-texture-band__title`, `.rds-texture-band__body`
- Collection Container + Toolbar: `.rds-collection`, `.rds-collection__toolbar`, `.rds-collection__title`, `.rds-collection__meta`, `.rds-collection__actions`, `.rds-collection__body`, `.rds-collection__row`, `.rds-collection__row-title`, `.rds-collection__row-detail`

## Lists and Tables Classes

- Table wrapper: `.rds-table-wrap`
- Table: `.rds-table`, `.rds-table__header-action`, `.rds-table__sort`, `.rds-table__cell--numeric`, `.rds-table__cell--actions`, `.rds-table__link`
- Table states: row `:hover`, `aria-selected="true"`, and `aria-disabled="true"`
- Data Grid wrapper: `.rds-data-grid-wrap`
- Data Grid: `.rds-data-grid`, `.rds-data-grid__cell--numeric`, `.rds-data-grid__cell--selected`, `.rds-data-grid__cell--disabled`, `.rds-data-grid__cell--header-muted`
- List View: `.rds-list-view`, `.rds-list-item`, `.rds-list-item--multiple`, `.rds-list-item__content`, `.rds-list-item__primary`, `.rds-list-item__secondary`, `.rds-list-item__meta`, `.rds-list-item__actions`
- List states: item `:hover`, `aria-selected="true"`, and `aria-disabled="true"`
- Expandable List Item: `.rds-list-item--expanded`, `.rds-list-item__disclosure`, `.rds-list-item__detail`, `.rds-list-item__detail-grid`, `.rds-list-item__label`, `.rds-list-item__value`
- Tree View: `.rds-tree`, `.rds-tree-item`, `.rds-tree-item__row`, `.rds-tree-item__toggle`, `.rds-tree-item__spacer`, `.rds-tree-item__icon`, `.rds-tree-item__text`, `.rds-tree-item__meta`
- Activity List: `.rds-activity-list`, `.rds-activity-item`, `.rds-activity-item__marker`, `.rds-activity-item__body`, `.rds-activity-item__title`, `.rds-activity-item__meta`, `.rds-activity-item__text`
- Timeline: `.rds-timeline`, `.rds-timeline-item`, `.rds-timeline-item__marker`, `.rds-timeline-item__body`, `.rds-timeline-item__time`, `.rds-timeline-item__title`, `.rds-timeline-item__text`

## Overlays and Feedback Classes

- Scrim: `.rds-scrim`
- Dialog: `.rds-dialog`, `.rds-dialog--sm`, `.rds-dialog--lg`, `.rds-dialog__header`, `.rds-dialog__title`, `.rds-dialog__body`, `.rds-dialog__footer`, `.rds-dialog__actions`
- Toast Shell: `.rds-toast-shell`, `.rds-toast-shell--fixed`
- Toast Message: `.rds-toast`, `.rds-toast--success`, `.rds-toast--warning`, `.rds-toast--danger`, `.rds-toast__icon`, `.rds-toast__title`, `.rds-toast__body`, `.rds-toast__close`
- Inline feedback: `.rds-message-banner` variants and `.rds-tooltip` continue to support this pass
- Dark theme: wrap any section with `data-theme="dark"`

## Advanced Component Classes

- Smart Search: `.rds-smart-search`, `.rds-smart-search__bar`, `.rds-smart-search__icon`, `.rds-smart-search__input`, `.rds-smart-search__filters`, `.rds-smart-search__filter`, `.rds-smart-search__filter-value`, `.rds-smart-search__results`, `.rds-smart-search__result`, `.rds-smart-search__result-title`, `.rds-smart-search__result-meta`
- Item Overview: `.rds-item-overview`, `.rds-item-overview__header`, `.rds-item-overview__icon`, `.rds-item-overview__title`, `.rds-item-overview__subtitle`, `.rds-item-overview__actions`, `.rds-item-overview__summary`, `.rds-item-overview__metric`, `.rds-item-overview__label`, `.rds-item-overview__value`
- Welcome Banner: `.rds-welcome-banner`, `.rds-welcome-banner__content`, `.rds-welcome-banner__eyebrow`, `.rds-welcome-banner__title`, `.rds-welcome-banner__body`, `.rds-welcome-banner__actions`, `.rds-welcome-banner__aside`, `.rds-welcome-banner__stat`, `.rds-welcome-banner__stat-value`, `.rds-welcome-banner__stat-label`
- Calendar: `.rds-calendar`, `.rds-calendar__header`, `.rds-calendar__actions`, `.rds-calendar__grid`, `.rds-calendar__weekday`, `.rds-calendar__day`, `.rds-calendar__day--muted`, `.rds-calendar__day--selected`, `.rds-calendar__event`
- Gauge: `.rds-gauge`, `.rds-rating-gauge`, `.rds-rating-gauge__star`, `.rds-rating-gauge__star--filled`, `.rds-rating-gauge__star--half`, `.rds-meter-bar`, `.rds-meter-bar__fill`, `.rds-meter-circle`, `.rds-meter-circle__value`
- Scoreboard Card: `.rds-scoreboard-card`, `.rds-scoreboard-card__header`, `.rds-scoreboard-card__label`, `.rds-scoreboard-card__value`, `.rds-scoreboard-card__trend`, `.rds-scoreboard-card__chart`, `.rds-scoreboard-card__meta`
- Data Visualization: `.rds-data-viz`, `.rds-data-viz--textured`, `.rds-data-viz__header`, `.rds-data-viz__legend`, `.rds-data-viz__plot`, `.rds-data-viz__bar`, `.rds-data-viz__summary`, `.rds-data-viz__metric`
- Collection Detail: `.rds-collection-detail`, `.rds-collection-detail__list`, `.rds-collection-detail__item`, `.rds-collection-detail__panel`, `.rds-collection-detail__header`, `.rds-collection-detail__summary`, `.rds-collection-detail__field`
- Information Organizer: `.rds-info-organizer`, `.rds-info-organizer__nav`, `.rds-info-organizer__nav-link`, `.rds-info-organizer__content`, `.rds-info-organizer__section`, `.rds-info-organizer__grid`, `.rds-info-organizer__tile`
- Hierarchy Card: `.rds-hierarchy-card`, `.rds-hierarchy-card--focus`, `.rds-hierarchy-card--compact`, `.rds-hierarchy-card__media`, `.rds-hierarchy-card__content`, `.rds-hierarchy-card__contact`, `.rds-hierarchy-card__tabs`, `.rds-hierarchy-card__tab`, plus tree classes for parent/child layouts
- Conveyor: `.rds-conveyor`, `.rds-conveyor--compact`, `.rds-conveyor__viewport`, `.rds-conveyor-control`, `.rds-conveyor__chip-row`, `.rds-conveyor__track`, `.rds-conveyor__item`, `.rds-conveyor__progress`, `.rds-conveyor__progress-fill`
- Film Strip: `.rds-film-strip`, `.rds-film-strip--compact`, `.rds-film-strip__viewport`, `.rds-film-strip-control`, `.rds-film-strip__track`, `.rds-film-strip__frame`, `.rds-film-strip__preview`, `.rds-film-strip__preview--texture`, `.rds-film-strip__preview--pattern`, `.rds-film-strip__caption`
- Indexer: `.rds-indexer`, `.rds-indexer--compact`, `.rds-indexer--rail-only`, `.rds-indexer__header`, `.rds-indexer__list`, `.rds-indexer__item`, `.rds-indexer__avatar`, `.rds-indexer__rail`, `.rds-indexer__letter`, `.rds-indexer__letter--truncated`
- Advanced states: use `aria-selected="true"`, `aria-current="true"`, `aria-disabled="true"`, and `tabindex="0"` on interactive cards/items where keyboard focus is needed
- Dark theme: wrap any section with `data-theme="dark"`
