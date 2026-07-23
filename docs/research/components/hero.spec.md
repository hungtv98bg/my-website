# Hero Specification

## Overview
- **Target file:** `src/components/Hero.tsx`
- **Screenshot:** `docs/design-references/taniarascia-desktop-1440.png`
- **Interaction model:** static

## DOM Structure
Hero wrapper contains copy and an image container. Copy has h1, two paragraphs, links.

## Computed Styles
- Hero desktop margin top 32px, bottom 64px.
- Wrapper display flex, gap 48px at ≥800px.
- H1: Outfit, 48px, weight 700, line-height 1.2; mobile 35.2px.
- Copy: 19.2px desktop, 17.6px mobile; max-width 600px.
- Image: 250px desktop, 100px mobile.
- Desktop image background circle: 200px, pink `#b12d6c`.
- Links: pink, weight 600, dotted 2px underline, 4px offset.

## Assets
- `/images/ram.png`

## Text Content
Hey, I'm Tania!
I'm a software engineer, open-source creator, and former professional chef. I've been
making websites since 1998 and writing on this blog for over ten years!
Everything on this site is written by me, not AI.
About Me; Email Newsletter.

## Responsive Behavior
- Desktop: copy then illustration in a row.
- Mobile: illustration then copy, column layout.

