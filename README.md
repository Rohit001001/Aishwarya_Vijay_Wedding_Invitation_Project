# 👑 Royal Hindu Wedding Invitation Suite
### Aishwarya & Vijay Kumar — 13th December 2026 • Davangere, Karnataka

A production-ready, ultra-luxury royal Hindu wedding invitation website built with **React (TypeScript)**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features

1. **Symmetrical Temple Split-Door Entrance**: Scroll-driven 50/50 opening palace doors revealing the glowing sanctum, Lord Ganesha medallion, and the holy Sanskrit blessing.
2. **Interactive 3D Save The Date**: Gold wax seal card that flips in 3D to reveal the Dhanu Lagna Muhurat, with 1-click Google Calendar sync and Apple/Outlook `.ics` calendar download.
3. **Canvas Falling Petals**: High-performance 60fps marigold, rose, and jasmine petal shower with toggle control.
4. **Offline Resilient Wedding Music**: Built-in traditional Shehnai, Tanpura, and Sitar melodies synthesized in the browser via Web Audio API.
5. **Themed Ceremonies Itinerary**: Distinct visual styling for Haldi, Mehndi & Sangeet, Grand Reception, and Vivah Sanskar with direct Google Maps navigation.
6. **Live Countdown Timer**: Real-time ticker counting down to Sunday, 13th December 2026 at 07:30 AM IST.
7. **Interactive Wishes Wall**: Digital guestbook with localStorage persistence and celebratory golden confetti explosions (`canvas-confetti`).
8. **Original Printed Card Viewer**: Modal allowing guests to view high-resolution scans of the physical printed wedding invitation card.

---

## 🚀 Quick Start (Running Locally)

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview the production build**:
   ```bash
   npm run preview
   ```

---

## ☁️ How to Host on Vercel (Recommended)

### Option 1: Via Vercel Dashboard (Easiest)
1. Push this folder to your GitHub / GitLab / Bitbucket account (or upload the repo).
2. Go to [vercel.com](https://vercel.com) and click **"Add New"** > **"Project"**.
3. Select your repository.
4. Vercel automatically detects **Vite** and uses the included `vercel.json` SPA routing.
5. Click **"Deploy"** — your live link is generated in under 1 minute!

### Option 2: Via Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the simple prompts in your terminal to deploy directly.

---

## 🛠️ Customizing Details (Single Source of Truth)

All couple names, parents, dates, venues, map links, and contact numbers are centralized in:
👉 `src/data/weddingData.ts`

Simply update that file to change any details across the entire website instantly.

---

## 📦 Project Structure

```
├── public/
│   └── assets/              # Symmetrical temple doors, avatars, scanned card photos
├── src/
│   ├── components/          # Hero, Navbar, DateReveal, Celebrations, WishesWall, etc.
│   ├── data/
│   │   └── weddingData.ts   # Centralized data file
│   ├── index.css            # Custom royal gold gradients & jaali textures
│   ├── App.tsx              # Root component
│   └── main.tsx             # App entry point
├── vercel.json              # Vercel SPA rewrite configuration
├── tailwind.config.js       # Custom royal color palette and fonts
└── package.json             # Dependencies and scripts
```
