# ProjectsAndFooter Specification

## Overview
- **Target files:** `src/components/Projects.tsx`, `src/components/SiteFooter.tsx`
- **Screenshot:** `docs/design-references/taniarascia-desktop-1440.png`
- **Interaction model:** static links with hover and pressed button states

## Project Styles
- Same responsive grid as Deep Dives.
- Card beige `#f6f0df`, 2px border `#ded4b2`, radius 6px, padding 12/16px.
- Year: 14px monospace, muted.
- Title: pink, 17.6px desktop, weight 600.
- Description: 14.4px, margin 8px 0 16px.
- Small buttons: 14px, padding 8px 12px, beige background, 2px border.

## Footer Styles
- Top border 1px `#e5dcbd`; outer padding-top/bottom 20px.
- Section max-width follows page, padding 24px 32px, vertical gap 24px.
- Menus are horizontal flex rows with 12px gap.
- Text 13px mobile / 14px desktop.

## Content
Projects: Keyboard Accordion, TakeNote, Chip8, Sokoban, New Moon, Snek with the live
years, descriptions, and action labels. Footer: Email signup, RSS feed, Bluesky,
Buy me a coffee, Gatsby, GitHub, Netlify, Made with ❤️ by Tania Rascia.

## Responsive Behavior
Project grid 1/2/3 columns at 0/800/1360px. Footer remains stacked.
