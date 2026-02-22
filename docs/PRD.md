---
title: CoEngineers Cinema
version: 1.0.0
status: Active
last_updated: 2026-02-22
author: CoEngineers
stack: React 19, Vite, Tailwind CSS 4, TypeScript
deployment: Vercel
---

# CoEngineers Cinema - Product Requirements Document

## Overview

CoEngineers Cinema is a polished cinema booking demonstration application built with React, Vite, and Tailwind CSS 4. The app allows users to browse now-playing films sourced from The Movie Database (TMDB) API, view film details and trailers, select seats with tiered pricing, and manage their bookings -- all within a sleek, dark-themed interface styled with the CoEngineers brand identity.

Bookings are persisted entirely in the browser using `localStorage`. There is no backend or authentication layer.

## Goals

- Deliver a visually refined, fully responsive cinema booking experience.
- Demonstrate modern frontend engineering with React 19, TypeScript, and Tailwind CSS 4.
- Provide a realistic seat selection and booking flow without requiring server infrastructure.
- Showcase the CoEngineers brand identity through consistent design language.

---

## Features

### 1. Movie Listing

The landing page displays a responsive grid of now-playing films retrieved from the TMDB API.

- **Layout**: 3 columns on desktop, 2 on tablet, 1 on mobile.
- **Each card** shows the film poster, title, release year, and average rating.
- **Search**: Text input to filter films by title (client-side, debounced).
- **Genre filtering**: Horizontal row of genre chips. Selecting a chip filters the grid to films matching that genre. Multiple genres may be selected simultaneously.
- **Loading state**: Skeleton placeholders while data is fetched.
- **Error state**: Friendly message with retry option if the TMDB request fails.

### 2. Movie Detail

A dedicated page for each film, accessed by clicking a card on the listing page.

- **Hero section**: TMDB backdrop image with gradient overlay.
- **Metadata**: Title, release year, genre tags, runtime (formatted as `Xhr Ymin`), audience rating (out of 10).
- **Synopsis**: Full overview text from TMDB.
- **Trailer**: Embedded YouTube player using the first available trailer from TMDB's video endpoint. Hidden gracefully if no trailer exists.
- **Showtimes**: Hardcoded daily showtime buttons: `10:30`, `13:00`, `15:30`, `18:00`, `20:30`. Selecting a showtime navigates the user to seat selection.

### 3. Seat Selection

An interactive seat map for the chosen film and showtime.

- **Grid**: 8 rows (A--H), 12 seats per row.
- **Aisle gaps**: Visual gaps after seats 4 and 8 in each row (creating three blocks of 4 seats).
- **Seat tiers**:

  | Tier     | Rows | Price  | Colour indicator |
  | -------- | ---- | ------ | ---------------- |
  | Standard | A--D | £8.50  | Grey (`#555555`) |
  | Premium  | E--F | £11.00 | Blue (`#3B82F6`) |
  | VIP      | G--H | £14.50 | Orange (`#F7931A`) |

- **Occupied seats**: 15--25% of seats are randomly marked as occupied on each visit (seeded per showtime for consistency within a session). Occupied seats are visually distinct and non-selectable.
- **Wheelchair accessible seats**: Row A, seats 1--2 and 11--12. Marked with an accessibility icon.
- **Selection rules**: Maximum of 6 seats per booking. Attempting to select a 7th seat shows a toast notification.
- **Running total**: Displays the number of selected seats, itemised tier breakdown, and total price. Updates in real time.
- **Screen indicator**: A curved element at the front of the seat map labelled "SCREEN" with a subtle glow effect.
- **Legend**: Visual key explaining seat colours and states (available, selected, occupied, accessible).
- **Confirm button**: Proceeds to booking confirmation. Disabled until at least one seat is selected.

### 4. Booking Confirmation

A visually designed ticket summary displayed after confirming a booking.

- **Ticket layout**: Card styled to resemble a physical cinema ticket.
- **Content**:
  - Film poster thumbnail
  - Film title
  - Selected showtime and date
  - Seat numbers (e.g., `E5, E6, F5`)
  - Itemised pricing per tier
  - Total price
  - Booking reference: 8-character alphanumeric string (uppercase), generated at confirmation time
- **Actions**:
  - "View My Bookings" button navigates to the bookings list.
  - "Book Another" button returns to the movie listing.
- **Persistence**: The booking is saved to `localStorage` upon reaching this screen.

### 5. My Bookings

A page listing all bookings stored in `localStorage`.

- **Each booking card** displays:
  - Film poster thumbnail (fetched from TMDB using the stored movie ID)
  - Film title
  - Showtime and date
  - Seat numbers
  - Total price
  - Booking reference
- **Cancel booking**: Each card has a cancel button. Cancellation prompts a confirmation dialogue before removing the booking from `localStorage`.
- **Empty state**: Friendly message with a link to browse films when no bookings exist.

---

## Data Model

```typescript
interface Booking {
  id: string;                // UUID v4
  reference: string;         // 8-char alphanumeric booking reference
  movieId: number;           // TMDB movie ID
  movieTitle: string;
  posterPath: string;        // TMDB poster path
  showtime: string;          // e.g. "18:00"
  date: string;              // ISO date string (YYYY-MM-DD)
  seats: SelectedSeat[];
  totalPrice: number;        // in pence, displayed as pounds
  createdAt: string;         // ISO datetime string
}

interface SelectedSeat {
  row: string;               // A-H
  number: number;            // 1-12
  tier: SeatTier;
  price: number;             // in pence
}

type SeatTier = 'standard' | 'premium' | 'vip';

interface SeatConfig {
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  isOccupied: boolean;
  isAccessible: boolean;
}

interface Showtime {
  time: string;              // e.g. "18:00"
  label: string;             // e.g. "6:00 PM"
}
```

---

## Technology Stack

| Layer       | Technology                |
| ----------- | ------------------------- |
| Framework   | React 19                  |
| Build tool  | Vite                      |
| Styling     | Tailwind CSS 4            |
| Routing     | React Router              |
| Language    | TypeScript (strict mode)  |
| Data source | TMDB API (v3)             |
| Storage     | Browser localStorage      |
| Fonts       | Satoshi, JetBrains Mono   |
| Deployment  | Vercel (via GitHub)       |

---

## Design Specifications

- **Theme**: Dark mode exclusively.
- **Background**: `#1A1A1A`
- **Accent colour**: Bitcoin Orange `#F7931A` -- used for interactive elements, highlights, and VIP indicators.
- **Font**: Satoshi for all UI text; JetBrains Mono for any code or reference strings.
- **Card radius**: `12px`
- **Button radius**: `8px`
- Full design tokens are documented in [BRAND.md](./BRAND.md).

---

## Out of Scope

The following are explicitly **not** included in this project:

- User authentication or account management
- Server-side backend or database
- Real payment processing
- Real-time seat availability or multiplayer seat locking
- Actual cinema scheduling or integration with cinema chains
- Email or SMS confirmation
- Progressive Web App (PWA) features
- Internationalisation (i18n) beyond British English
- Admin panel or content management
- Analytics or telemetry

---

## Success Criteria

1. **Functional completeness**: All five features (listing, detail, seat selection, confirmation, my bookings) are fully implemented and navigable.
2. **Responsive design**: The application renders correctly and is fully usable across mobile (375px), tablet (768px), and desktop (1280px+) viewports.
3. **Performance**: Lighthouse performance score of 90+ on desktop.
4. **Accessibility**: All interactive elements are keyboard-navigable. Seat map includes ARIA labels. Colour is not the sole indicator of seat state.
5. **Data integrity**: Bookings persist correctly in `localStorage` across page reloads and browser sessions.
6. **Brand consistency**: UI matches the CoEngineers brand guidelines as defined in `BRAND.md` -- correct colours, typography, spacing, and component styles.
7. **Error handling**: Graceful fallbacks for TMDB API failures, missing trailers, and empty booking lists.
8. **Code quality**: TypeScript strict mode with no `any` types. Consistent component structure and naming conventions.
