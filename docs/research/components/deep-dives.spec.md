# DeepDives Specification

## Overview
- **Target file:** `src/components/DeepDives.tsx`
- **Screenshot:** `docs/design-references/taniarascia-desktop-1440.png`
- **Interaction model:** static card links with hover

## Computed Styles
- Grid gap 8px mobile, 16px desktop.
- Columns: 1 below 800px, 2 at 800px, 3 at 1360px.
- Card: flex center, gap 16px, padding 12px mobile / 16px desktop,
  beige `#f6f0df`, 2px border `#ded4b2`, radius 6px.
- Thumbnail: 40×40px.
- Title: Outfit/system sans, 17.6px desktop, weight 600, line-height 1.3.
- Hover: border and title change to `#b12d6c`.

## Assets
GraphQL, React, webpack, JS, Redux, Apple, CSS, Vue, floppy, writing, terminal WebP
assets under `/images`.

## Responsive Behavior
1/2/3 columns at 0/800/1360px.

