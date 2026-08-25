<img width="1983" height="793" alt="ChatGPT Image Aug 25, 2026, 11_23_05 AM" src="https://github.com/user-attachments/assets/b978f370-f945-49f4-a418-3405dee8b234" />


# AURA — AI-Powered Interior Intelligence Platform

![Status](https://img.shields.io/badge/status-ongoing-yellow)
![Stack](https://img.shields.io/badge/stack-MERN-green)

AURA is an AI-powered interior design and Vastu Shastra analysis platform. It combines computer vision with traditional Vastu principles to help users understand and improve the harmony of their living spaces — turning a simple room photo into an actionable, data-backed interior report.

A personal project by Dhiru.

---

## Status

**Ongoing / In Development**

AURA is under active development. Core features are functional and being iterated on.

---

## What It Does

1. **Upload** — User uploads a photo of a room.
2. **Analyze** — Google Gemini (computer vision) detects room type, furniture, colors, and lighting conditions.
3. **Cross-Reference** — Detected attributes are checked against Vastu Shastra directional rules.
4. **Score & Recommend** — AURA generates a **Harmony Score** along with personalized interior design and Vastu recommendations.
5. **Export** — Users can export their full report as a **PDF**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js, Express |
| Database | MongoDB |
| AI / Vision | Google Gemini |
| Media Storage | Cloudinary |
| Real-time Updates | Socket.IO |
| Auth | JWT |

**Design language:** Warm, premium aesthetic — ivory/cream/beige backgrounds with olive green, forest green, and champagne gold accents. Minimal, luxury feel inspired by Apple/Google keynote-quality UI. Avoids blue/purple/neon palettes.

---

## Features

- Room photo upload and AI-based analysis
- Automated detection of room type, furniture, color palette, and lighting
- Vastu Shastra rule-based cross-referencing
- Harmony Score generation
- Personalized interior + Vastu recommendations
- Exportable PDF reports
- Real-time progress updates via Socket.IO
- Secure authentication via JWT

---

---

## Roadmap

- [ ] Finalize Harmony Score algorithm calibration
- [ ] Expand Vastu rule coverage across room types
- [ ] Polish PDF export formatting
- [ ] Deployment to production

---

*This README reflects the current state of the AURA project as an ongoing build. Status will be updated to Production upon deployment.*
