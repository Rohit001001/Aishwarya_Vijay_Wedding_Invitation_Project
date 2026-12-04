---
name: "Aishwarya & Vijay Kumar Royal Wedding"
description: "A sacred Vedic temple sanctum visual system balancing royal Indian architectural symmetry, molten gold foil, and warm sandalwood parchment."
colors:
  primary: "#8B1E2D"
  primary-deep: "#42131E"
  primary-rich: "#6E1F2E"
  primary-night: "#2D050B"
  gold-metallic: "#D4AF37"
  gold-light: "#F3E5AB"
  gold-rich: "#E6CA65"
  gold-antique: "#B5965A"
  haldi-amber: "#F59E0B"
  marigold-deep: "#D97706"
  neutral-bg: "#FAF7F2"
  neutral-paper: "#FFFFFF"
  neutral-sandalwood: "#F6EFE0"
  neutral-border: "rgba(212, 175, 55, 0.45)"
  text-primary: "#26090F"
  text-muted: "#6E1F2E"
typography:
  display:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cinzel, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.15em"
  body:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.01em"
  label:
    fontFamily: "Cinzel, serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.2em"
rounded:
  sm: "8px"
  md: "16px"
  lg: "24px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.gold-metallic}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.gold-rich}"
  button-secondary:
    backgroundColor: "{colors.neutral-paper}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  card-elevated:
    backgroundColor: "{colors.neutral-paper}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "32px 32px"
---

# Design System: Aishwarya & Vijay Kumar Royal Wedding

## Overview

**Creative North Star: "The Temple Sanctum"**

The visual world evokes standing directly before the sacred sanctum sanctorum of an ancient South Indian temple at golden hour. Architecture, light, and materiality lead: carved marble facades, symmetrical colonnades, glistening reflecting courtyards, and molten gold leaf inscriptions. It treats the digital invitation as a sacred royal proclamation rather than a generic party page.

The design is grounded in reverence, dignity, and celebratory warmth. Rich imperial maroon (`#2D050B` to `#8B1E2D`) anchors the sacred background, while radiant metallic golds (`#D4AF37`, `#F3E5AB`) convey divine auspiciousness. Delicate sandalwood parchment (`#FAF7F2`) softens reading zones, ensuring that long lineages, Vedic shlokas, and ceremony details remain effortless to read on any smartphone.

**Key Characteristics:**
- **Architectural Symmetry**: Balanced double doors, twin shikhara spires, centered portals, and mirrored royal portrait badges.
- **Molten Gold Embellishment**: Multi-stop metallic gold foil typography and fine double-wire brass filigree borders.
- **Ceremonial Typography Pairing**: Sacred Devanagari calligraphy and Cinzel lapidary capitals juxtaposed with classical Playfair serif and modern sans body copy.
- **Organic Festivity**: Softly drifting marigold and rose petals rendered at a steady 60fps across canvas layers.

## Colors

The palette draws directly from sacred Hindu marriage rituals: auspicious vermillion (kumkum/sindoor), turmeric gold (haldi), sacred temple brass, and warm sandalwood paste.

### Primary
- **Imperial Maroon** (`#8B1E2D` / `#42131E`): The regal foundational color. Used on headers, hero backdrops, and primary card accents to convey timeless heritage.

### Secondary
- **Temple Gold & Brass** (`#D4AF37` / `#F3E5AB`): Sacred metallic illuminator. Used for gold foil typography, icon medals, card borders, and primary CTA gradients.
- **Haldi & Marigold Ochre** (`#F59E0B` / `#D97706`): Joyful festival highlight. Accents the Haldi ceremony, live countdown diodes, and falling blossoms.

### Neutral
- **Sacred Sandalwood Cream** (`#FAF7F2`): Warm ivory paper tone used for section backgrounds and card contrast zones.
- **Parchment White** (`#FFFFFF`): Crisp card canvas ensuring maximum contrast and legibility for guest details.
- **Deep Mahogany** (`#26090F`): High-contrast grounding dark used for footer panels and deep shadow layers.

### Named Rules
**The Auspicious Gold Rule.** Gold is never flat or muddy. Whenever used for prominent typography or borders, gold must include a multi-stop highlight (`#FFF8D6` to `#AA8020`) or a luminous ambient glow to replicate genuine beaten gold leaf.

**The Sacred Contrast Rule.** Body text is never set in pale yellow on white; all functional details, times, and phone numbers must meet WCAG AAA contrast in deep maroon (`#42131E` or `#26090F`) against sandalwood backgrounds.

## Typography

**Display Font:** Playfair Display (with Georgia, serif fallback)  
**Sacred & Heading Accent:** Cinzel (with serif fallback)  
**Script Connector:** Great Vibes (with cursive fallback)  
**Body Font:** Plus Jakarta Sans (with sans-serif fallback)  

**Character:** Dignified, ceremonial, and monumental. Cinzel handles solemn uppercase declarations and Sanskrit headers; Playfair provides romantic editorial elegance for couple names; Plus Jakarta Sans keeps logistical information effortlessly scannable.

### Hierarchy
- **Display** (Bold 700, 3.5rem – 4.5rem, line-height 1.15): Couple names on the Hero and major milestone headings.
- **Headline** (Bold 700, 2rem – 2.5rem, line-height 1.25): Major section titles ("The Wedding Itinerary", "Meet the Bride & Groom").
- **Title** (Bold 700, 1.125rem – 1.35rem, letter-spacing 0.15em uppercase): Card titles, ceremony names, and invocation banners.
- **Body** (Regular 400 & Medium 500, 0.875rem – 1rem, line-height 1.6): Narrative bios, parents' invitations, and travel guides.
- **Label** (Bold 700, 0.65rem – 0.75rem, letter-spacing 0.2em uppercase): Badges, ceremony tags, calendar timestamps, and CTA buttons.

### Named Rules
**The Sacred Inscription Rule.** All Sanskrit invocations (*|| श्री गणेशाय नमः ||*, Shlokas) and Panchanga declarations must be wrapped in dignified Cinzel or serif framing with generous letter-spacing, never compressed into generic body text.

## Layout

The spatial model uses a centered 12-column responsive grid constrained to a maximum width of 1152px (`max-w-6xl`) with 24px – 32px gutter padding. 

- **Vertical Rhythm**: Generous section spacing (`py-24` to `py-28`, 96px – 112px) allows each ceremonial act to stand alone with solemn breathing room.
- **Responsive Stacking**: 2-column ceremony and couple profile grids collapse gracefully to a single unified column on viewport widths under 768px.
- **Texture Grounding**: The background features a subtle radial Jaali lattice pattern (`bg-jaali-pattern`) overlaid across sandalwood backgrounds to prevent digital sterility.

## Elevation & Depth

Surfaces rely on **tactile architectural layering** rather than floaty generic shadows. A card feels like an embossed royal farman or invitation sheet laid upon rich velvet.

### Shadow Vocabulary
- **Royal Card Shadow** (`box-shadow: 0 4px 6px -1px rgba(110, 31, 46, 0.05), 0 12px 24px -4px rgba(110, 31, 46, 0.1)`): Standard resting elevation for ceremony and information cards.
- **Gold Glow Ambient** (`box-shadow: 0 0 25px rgba(212, 175, 55, 0.45)`): Active state on gold badges, wax seals, and highlighted Muhurat cards.
- **Double Wire Filigree** (`border: 2px solid #D4AF37; box-shadow: inset 0 0 0 1px rgba(212, 175, 55, 0.3)`): Structural depth on primary ritual cards.

### Named Rules
**The Sanctum Depth Rule.** Interactive elements (the 3D Date card, the music pill, the door portal) must preserve true 3D transform depth with spring physics rather than abrupt linear scale snaps.

## Shapes

- **Corners**: Cleanly rounded corners throughout. Small badges use full pill shapes (`rounded-full`, 9999px), while content cards use generous 24px radii (`rounded-3xl`).
- **Framing Geometry**: Concentric circles for couple portraits and deity medallions, reminiscent of temple mandalas and royal gold coins.
- **Borders**: Metallic gold borders are always dual-layered (a 1px – 2px primary stroke paired with an inset or outer translucent glow).

## Components

### Buttons
- **Primary Action**: Pill-shaped (`rounded-full`), padded with 14px 28px, wrapped in a radiant gradient from `#D4AF37` to `#D97706` with maroon bold text. Hover triggers a subtle scale lift (`scale-102`) and intensified gold glow.
- **Secondary / Ghost**: Sandalwood or white canvas with a 1px gold border and deep maroon text.

### Ceremony & Content Cards
- **Structure**: Rounded 24px (`rounded-3xl`) cards on pure white or ivory backgrounds with dual gold-wire borders.
- **Header Elements**: Dedicated category badge pinned to top right (e.g., "AUSPICIOUS MUHURAT", "GALA EVENING").
- **Swatch Indicators**: Dress code guidelines feature tactile circular fabric gradient swatches.

### Interactive 3D Date Card
- **Front Face**: Deep imperial velvet maroon with a stamped circular golden wax seal ("A & V").
- **Back Face**: Pure white card revealing Muhurat timings, reception hours, and venue landmarks.
- **Interaction**: Flips 180 degrees on click with a golden confetti shower.

### Music Pill
- **Floating Widget**: Pinned to the bottom-right corner with a rotating vinyl disc icon, live track label ("Shehnai & Sitar"), and sound toggle.

## Do's and Don'ts

### Do:
- **Do** preserve the exact spelled names of elders, grandparents, and parents as printed on the original card.
- **Do** provide direct, single-tap navigation links for Google Maps on every venue mention.
- **Do** maintain smooth spring physics (`useSpring`) on scroll-driven portal animations.
- **Do** allow guests to pause or toggle falling petals and background music at will.

### Don't:
- **Don't** use cold synthetic blues, neons, or high-tech purple gradients.
- **Don't** use asymmetrical door splitting where one half contains sky and the other contains architecture.
- **Don't** obscure critical schedule information (date, time, venue) inside unreadable cursive scripts.
- **Don't** fabricate dates or venues; all data must flow strictly from `weddingData.ts`.
