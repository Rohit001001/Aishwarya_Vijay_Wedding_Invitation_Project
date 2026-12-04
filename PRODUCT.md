# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are family members, relatives, friends, and honored guests attending the wedding of Aishwarya and Vijay Kumar in Davangere and Dharwad, Karnataka. They arrive on mobile phones or desktop browsers seeking:
1. Precise ceremony timings and the auspicious Dhanu Lagna Muhurat (Sunday, 13th December 2026, 7:30 AM – 8:15 AM).
2. Itinerary and attire guidance for multi-day events (Haldi, Mehendi & Sangeet, Grand Reception, and Vivah Sanskar).
3. One-click GPS navigation to Trishul Kalabhavan on P.B. Road, Davangere.
4. Seamless calendar integration (Google Calendar & Apple/Outlook `.ics` download).
5. Family contact lines for coordination and sending warm blessings to the newlyweds.

## Product Purpose

To serve as a high-fidelity, mobile-first, luxury royal Hindu wedding invitation that honors family heritage, preserves sacred Vedic rituals, and provides flawless guest utility with smooth interactive animations.

## Positioning

An ultra-luxury royal digital invitation suite that pairs deep South Indian / North Karnataka cultural authenticity (Panchanga Sankalpa, Kuladevata invocations, Dhanu Lagna Muhurat, original printed card inspection) with contemporary interactive craft (scroll-driven splitting temple doors, Web Audio Shehnai/Tanpura synthesis, and a live wishes wall).

## Operating Context

- Mobile-first web environment accessed via WhatsApp and SMS invitation links by guests of all age groups (elders, cousins, out-of-town travelers).
- Used on-the-go for quick venue navigation, parking details, and schedule verification during wedding days.
- Deployed as a high-speed Single Page Application (SPA) on Vercel.

## Capabilities and Constraints

- **Confirmed Ceremonies & Timings**:
  - Mangal Snanam & Haldi: Friday, 11th December 2026, Banashankari Nilaya, Dharwad.
  - Mehndi & Sangeet: Saturday, 12th December 2026, 11:00 AM, Trishul Kalabhavan, Davangere.
  - Grand Reception: Saturday, 12th December 2026, 07:00 PM, Trishul Kalabhavan, Davangere.
  - Vivah Sanskar & Maangalyadharana: Sunday, 13th December 2026, 07:30 AM – 08:15 AM (Dhanu Lagna Muhurat), Trishul Kalabhavan, Davangere.
- **Constraints**:
  - No external database dependencies; guest wishes persist locally via `localStorage`.
  - Offline-resilient audio synthesis via Web Audio API for traditional Shehnai/Tanpura melodies without broken audio links.
  - Zero build or TypeScript errors (`tsc && vite build`).

## Brand Commitments

- **Auspicious Palette**: Vermillion / Royal Maroon (`#4A0E17`, `#2D050B`, `#8B1E2D`), Sacred Temple Gold (`#D4AF37`, `#F3E5AB`), Marigold / Haldi Ochre (`#F59E0B`), and Warm Sandalwood / Ivory (`#FAF7F2`).
- **Typography**: Regal Serif (`Playfair Display`), Sacred Inscription (`Cinzel`), Cursive Script (`Great Vibes`), and Clean UI Sans (`Plus Jakarta Sans`).
- **Sacred Invocations**:
  - *|| श्री गणेशाय नमः ||* (Om Shree Ganeshay Namah)
  - *|| Shri Gajanana Prasanna ||*, *|| Shri Tulajabhavani Prasanna ||*, *|| Shri Venkateshwar Prasanna ||*
  - Ganesha Shloka: *वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥*
  - Hero Portal Blessing: *मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः । मंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः ॥*
- **Couple & Family Names**:
  - Bride: Chi. Kum. Sou. Aishwarya (M.Com.), D/o Smt. Jyoti & Late Shri Dayanand Jadhav, Dharwad.
  - Groom: Chi. Vijay Kumar A. G. (3D Animation), S/o Smt. Pushpa & Shri Gurunathrao Amberkar, Davangere.
  - Hosts: Smt. Mangala & Shri Rajendra Jadhav, Dharwad.

## Evidence on Hand

- Authentic physical wedding invitation cards scanned and verified in `invitation card/` and `public/assets/` (`card-front.jpg` and `card-inner.jpg`).
- Golden-Hour Hindu Temple photography (`Golden-Hour Hindu Temple Reflections.png`) and symmetrical facade (`temple-symmetrical.jpg`).
- Host contact numbers: `+91 8050511516`, `+91 9740419802`.
- Residence address: Banashankari Nilaya, Near Joshi Mangal Karyalaya, 2nd Bus Stop, Madihal Main Road, Dharwad.

## Product Principles

1. **Reverence First**: Every section treats cultural rituals, elders' blessings, and Vedic muhurats with dignity and typographic prominence.
2. **Effortless Guest Utility**: Directions, calendar syncing, and contact buttons must be accessible in a single tap on mobile devices.
3. **Buttery Performance**: High-fidelity motion (split-door hero, canvas falling petals, 3D card flips) must maintain a solid 60fps without layout shifts or jank.
4. **Factual Integrity**: Never invent dates, addresses, or family names; all information strictly reflects confirmed family sources.

## Accessibility & Inclusion

- Responsive layout optimized for smartphones (360px) up to ultra-wide displays (4K).
- High-contrast text readability (gold and ivory against deep maroon backdrops).
- Accessible controls for audio playback (play/pause/mute) and petal particle toggle for reduced-motion preferences.
