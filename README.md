# Sunny Resort 3D

A bright, pastel-matte 3D cozy tennis island game and interactive **GameSir Super Nova** controller tutorial built with **Three.js**, **Vite**, procedural Web Audio, and zero external asset dependencies.

## Features
* **3-Island 3D Archipelago Hub:** Sunlit turquoise bay with live animated islands (**Sunny Court 3D** playable now; **Breezy Bay Glide** & **Pebble Putt Resort** preview dioramas) plus a built-in **Live Controller Check** drawer.
* **4 Rotating Resort Venues:** Automatically rotates every match (or pick in Match Setup):
  * **Sunny Cove** — Mediterranean blue hard court, palms & striped beach umbrellas
  * **Sunset Clay** — Golden-hour terracotta clay court, long shadows & glowing tiki lanterns
  * **Sakura Garden** — Spring emerald lawn court, cherry blossom trees, stone lanterns & drifting 3D pink petals
  * **Starlight Pier** — Twilight-night pier court, glowing fairy lights, warm stadium spotlights & moonlit bay
* **Wii-Sports Tennis Match Mode & 3 Difficulties:** Choose **Rookie**, **Pro**, or **Island Champion**, playing either **Classic Tennis Set** (`0–15–30–40–Deuce–Advantage`, first to 2 games) or **Quick 5-Point Match** — 100% navigable via controller.
* **Fluid 3-Phase Racket Animations & Fiery Smashes:** Wind-up anticipation, torso-twist snap with 3D swing-arc smear, leaping overhead Fire Smashes with flame/ember particle trails, diving lunges, and expressive Lob-Bot reactions.
* **5-Tier Controller Mastery Progression & Combo Shots:** Gradually guides new players from Left Stick movement → ABXY shots → analog triggers → button-combination shots (`LT+B` Feather Drop, `LT+A` Diving Lunge, `RT+Y` Meteor Fire Smash, `RT+X` Tornado Super Slice), with an **Unlock All Moves** toggle in Pause/Match Setup.
* **GameSir Super Nova Ready:** Hall-effect radial deadzone (`0.10`), live **Xbox ↔ Switch** magnetic ABXY swap, analog & hair-trigger lock support, dual-motor haptic rumble (toggleable), floating SVG controller overlay with pulsing target halos, and full Keyboard+Mouse fallback.

## Quick Start (Local)
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (default `http://localhost:5173`) in **Chrome or Edge**.

To build a static production bundle (`dist/`):
```bash
npm run build
npm run preview
```

For full website deployment instructions (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel/Nginx, or serving `dist/` with Python), see **[HOSTING.md](./HOSTING.md)**.

## Controls

| Action | GameSir Super Nova (Xbox / Switch) | Keyboard + Mouse |
|---|---|---|
| Move / Navigate Menus | Left Stick | `W A S D` |
| Camera Peek / Hub Browse | Right Stick / `D-Pad` | `Arrow Keys` |
| Topspin Drive / Confirm | Bottom (`A` / `B`) | `J` or `Space` |
| High Sunny Lob / Back | Right (`B` / `A`) | `K` |
| Curving Slice | Left (`X` / `Y`) | `L` |
| Blazing Smash | Top (`Y` / `X`) | `I` |
| Super Charge (Hold / Release) | `RT` (analog or hair-trigger) | `E` or `Left Click` |
| Quick-Step Dash | `LT` | `Q` or `Right Click` |
| **Feather Drop Shot** *(Tier 4)* | `LT + B` / `LT + A` | `Q + K` |
| **Diving Lunge Save** *(Tier 4)* | `LT + A` / `LT + B` | `Q + J` |
| **Meteor Fire Smash** *(Tier 5)* | `RT + Y` / `RT + X` | `E + I` |
| **Tornado Super Slice** *(Tier 5)* | `RT + X` / `RT + Y` | `E + L` |
| Camera Preset / Cute Emotes | `D-Pad` | `1` `2` `3` `4` |
| Toggle Controller Overlay | `Select` / `View` | `Tab` |
| Pause / Match Setup | `Start` / `Menu` | `Esc` |

> **Note:** Switch between **Xbox** and **Switch** magnetic ABXY caps anytime using the top-right pill — every coaching cue, floating 3D badge, combo pill, and SVG button cap updates immediately.
