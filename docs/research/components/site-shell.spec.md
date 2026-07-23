# SiteShell Specification

## Overview
- **Target file:** `src/components/SiteShell.tsx`
- **Screenshot:** `docs/design-references/taniarascia-desktop-1440.png`
- **Interaction model:** static shell with fixed/sticky navigation

## DOM Structure
Layout contains a `Navbar`, `Sidebar`, and main slot. Navbar is mobile/tablet only.
Sidebar is desktop only.

## Computed Styles
- Root: background `#fdf9ee`, text `#25252b`, body font system sans, line-height 1.6.
- Layout ≥1020: grid columns `260px 1fr`; max width `1348px`; centered.
- Navbar: fixed top 0, height 60px, full width, `z-index:10`, beige background,
  1px bottom border `#e5dcbd`.
- Sidebar: sticky top 0, width 260px, height 100vh, overflow-y auto, 1px right border.
- Sidebar sections: margin 20px, padding-bottom 24px, 1px bottom border.
- Main content: max-width 1020px; padding 24px mobile, 32px desktop.

## States & Behaviors
- Navbar hidden and sidebar visible at 1020px.
- Sidebar hidden and navbar visible below 1020px.
- Link/button hover uses `#f6f0df`; active press scales to .95.

## Text Content
Tania Rascia; About Me; Blog; Notes; Projects; Stay Connected; Email signup; Bluesky;
RSS feed.

## Responsive Behavior
- Desktop: sticky left sidebar.
- Tablet/mobile: fixed top navigation and 60px top layout offset.

