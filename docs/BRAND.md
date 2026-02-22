---
title: CoEngineers Cinema - Brand Reference
version: 1.0.0
last_updated: 2026-02-22
source: CoEngineers Season 2 Brand Identity
---

# CoEngineers Cinema - Brand Reference

This document defines the visual design tokens and component styles for CoEngineers Cinema, derived from the CoEngineers Season 2 brand identity.

---

## Colour Palette

### Core Colours

| Token             | Hex       | Usage                                                             |
| ----------------- | --------- | ----------------------------------------------------------------- |
| Bitcoin Orange     | `#F7931A` | Accent colour only. Buttons, links, highlights, active states. **Never used as a background fill.** |
| Background Dark    | `#1A1A1A` | Page background                                                   |
| Card Surface       | `#222222` | Card and panel backgrounds                                        |
| Border             | `#333333` | Dividers, card borders, subtle separators                         |
| Primary Text       | `#FFFFFF` | Headings, body text, high-emphasis content                        |
| Secondary Text     | `#A3A3A3` | Captions, labels, supporting text, metadata                       |

### Semantic Colours

| Token   | Hex       | Usage                                      |
| ------- | --------- | ------------------------------------------ |
| Success | `#22C55E` | Confirmation messages, success indicators  |
| Warning | `#EAB308` | Alerts, caution states                     |
| Error   | `#EF4444` | Error messages, destructive actions        |
| Info    | `#3B82F6` | Informational badges, help text            |

### Cinema-Specific Colours

| Token         | Hex       | Usage                                         |
| ------------- | --------- | --------------------------------------------- |
| Standard Seat | `#555555` | Rows A--D, standard tier indicator             |
| Premium Seat  | `#3B82F6` | Rows E--F, premium tier indicator              |
| VIP Seat      | `#F7931A` | Rows G--H, VIP tier indicator (Bitcoin Orange) |

#### Seat State Colours

| State     | Treatment                                               |
| --------- | ------------------------------------------------------- |
| Available | Tier colour at 100% opacity                             |
| Selected  | Tier colour with a bright ring or scale-up effect       |
| Occupied  | `#333333` with reduced opacity, non-interactive cursor  |
| Accessible| Tier colour with wheelchair icon overlay                |

---

## Typography

### Font Families

| Font           | Weights       | Usage                                         |
| -------------- | ------------- | --------------------------------------------- |
| Satoshi        | 400, 500, 700 | All UI text: headings, body, labels, buttons  |
| JetBrains Mono | 400           | Booking references, code snippets, monospaced content |

### Type Scale

| Token | Size   | Weight      | Line Height | Usage                          |
| ----- | ------ | ----------- | ----------- | ------------------------------ |
| h1    | 32px   | Satoshi 700 | 1.2         | Page titles                    |
| h2    | 24px   | Satoshi 700 | 1.3         | Section headings               |
| h3    | 20px   | Satoshi 600 | 1.3         | Card titles, subsection heads  |
| h4    | 18px   | Satoshi 500 | 1.4         | Labels, small headings         |
| body  | 16px   | Satoshi 400 | 1.5         | Body text, descriptions        |
| sm    | 14px   | Satoshi 400 | 1.5         | Captions, metadata, help text  |
| xs    | 12px   | Satoshi 400 | 1.4         | Badges, fine print, timestamps |
| mono  | 14px   | JetBrains Mono 400 | 1.5   | Booking references, code       |

---

## Spacing

### Padding Scale

| Token | Value | Usage                                       |
| ----- | ----- | ------------------------------------------- |
| sm    | 16px  | Compact elements, badges, inline spacing    |
| md    | 24px  | Card padding, standard section spacing      |
| lg    | 32px  | Section gaps, larger component padding      |
| xl    | 48px  | Page-level vertical spacing, hero sections  |

### Border Radius

| Element  | Radius | Notes                            |
| -------- | ------ | -------------------------------- |
| Cards    | 12px   | All card-style containers        |
| Buttons  | 8px    | All button variants              |
| Badges   | 6px    | Genre chips, status indicators   |
| Inputs   | 8px    | Text fields, search bar          |
| Avatars  | 50%    | Circular elements (if used)      |

---

## Components

### Cards

```
Background:  #222222
Border:      1px solid #333333 (optional, used for emphasis)
Radius:      12px
Padding:     24px
Shadow:      none (flat design)
Hover:       Subtle border colour shift to #444444 or slight translateY(-2px)
```

### Buttons

#### Primary Button

```
Background:  #F7931A (Bitcoin Orange)
Text:        #FFFFFF
Font:        Satoshi 700, 16px
Padding:     12px 24px
Radius:      8px
Hover:       Brightness increased to ~110%
Active:      Brightness reduced to ~90%
Disabled:    Opacity 0.5, cursor not-allowed
```

#### Secondary Button

```
Background:  transparent
Border:      1px solid #F7931A
Text:        #F7931A
Font:        Satoshi 700, 16px
Padding:     12px 24px
Radius:      8px
Hover:       Background #F7931A at 10% opacity
Active:      Background #F7931A at 20% opacity
Disabled:    Opacity 0.5, cursor not-allowed
```

#### Ghost Button

```
Background:  transparent
Border:      none
Text:        #A3A3A3
Font:        Satoshi 500, 14px
Padding:     8px 16px
Radius:      8px
Hover:       Text colour #FFFFFF
```

#### Destructive Button

```
Background:  transparent
Border:      1px solid #EF4444
Text:        #EF4444
Font:        Satoshi 700, 14px
Padding:     8px 16px
Radius:      8px
Hover:       Background #EF4444 at 10% opacity
```

### Genre Chips

```
Background:  #333333
Text:        #A3A3A3
Font:        Satoshi 500, 14px
Padding:     6px 14px
Radius:      6px
Active:      Background #F7931A, Text #FFFFFF
Hover:       Background #444444
```

### Toast Notifications

```
Background:  #222222
Border-left: 4px solid (colour varies by type: success/warning/error/info)
Text:        #FFFFFF
Radius:      8px
Padding:     16px
Position:    Fixed, top-right, 24px from edges
Duration:    4 seconds with fade-out
```

### Screen Indicator (Seat Map)

```
Shape:       Curved rectangle (wider at top, narrower at bottom)
Background:  #333333
Text:        "SCREEN", Satoshi 500, 12px, #A3A3A3
Glow:        Box-shadow 0 0 30px rgba(247, 147, 26, 0.15)
Margin:      32px below the indicator before the first seat row
```

### Ticket Card (Booking Confirmation)

```
Background:  #222222
Radius:      12px
Border:      1px dashed #333333 (to mimic a tear-off ticket)
Padding:     24px
Divider:     Horizontal dashed line (#333333) between movie info and pricing
Reference:   JetBrains Mono 400, 18px, #F7931A
```

---

## Iconography

- Use outlined icon style (e.g., Lucide React or Heroicons outline set).
- Icon size: 20px for inline, 24px for standalone.
- Icon colour: Inherits text colour by default. Bitcoin Orange for interactive or highlighted icons.
- Wheelchair accessibility icon: Standard universal symbol, displayed at 16px within seat cells.

---

## Responsive Breakpoints

| Breakpoint | Width  | Columns (movie grid) |
| ---------- | ------ | -------------------- |
| Mobile     | < 640px  | 1                  |
| Tablet     | 640--1023px | 2               |
| Desktop    | >= 1024px | 3                 |

---

## Motion and Transitions

- **Default transition**: `150ms ease` for colour and opacity changes.
- **Hover transforms**: `200ms ease` for translateY and scale effects.
- **Page transitions**: Subtle fade-in (`200ms ease-in`) on route changes.
- **Seat selection**: Quick scale pulse (`150ms`) when a seat is selected or deselected.
- **Toast entrance**: Slide in from right (`250ms ease-out`), fade out (`200ms ease-in`).

---

## Accessibility Notes

- Maintain a minimum contrast ratio of 4.5:1 for all text against its background.
- Bitcoin Orange (`#F7931A`) on `#1A1A1A` achieves approximately 5.5:1 -- acceptable for large text and UI components but should be verified for small body text.
- Never rely on colour alone to communicate seat tier or state. Always pair with labels, icons, or patterns.
- All interactive elements must have visible focus indicators (2px solid `#F7931A` outline with 2px offset).
- Seat map must include ARIA labels describing row, seat number, tier, and current state.
