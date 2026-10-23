# Shubham Verma — 3D Developer Portfolio 🚀

An immersive, cinematic personal portfolio built with **React + TypeScript + Three.js + GSAP**.
It features a fully interactive 3D avatar, scroll-driven storytelling, a physics-based tech stack, and a custom cursor experience.

![Portfolio Preview](https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Modern%20dark-mode%20developer%20portfolio%20website%20hero%20section%20UI%2C%20cinematic%20premium%20web%20design%2C%20bold%20typography%2C%203D%20stylized%20character%20on%20the%20right%2C%20deep%20purple%20and%20black%20background%2C%20tech%20stack%20icons%2C%20high%20fidelity%20web%20design%20mockup&image_size=landscape_16_9)

---

## ✨ Features

- **Interactive 3D Character** — A rigged GLB avatar rendered with Three.js that tracks the mouse, follows touches, and reacts to hover states.
- **Cinematic Loading Screen** — A progress-driven intro (`0 → 100%`) with a marquee, animated reveal, and a smooth GSAP hand-off to the main scene.
- **Scroll-Driven Animations** — GSAP `ScrollTrigger` powers pinned sections, horizontal project scrolling, and staggered text reveals (`SplitText`).
- **Physics-Based Tech Stack** — 30 floating spheres textured with tech logos, simulated with Rapier physics and ambient occlusion (`N8AO`).
- **Custom Cursor** — A magnetic, context-aware cursor with hover and `data-cursor="disable"` zones.
- **Responsive by Design** — The 3D scene is handled differently for desktop vs. mobile (`<= 1024px`) for performance and layout.
- **Fully Typed** — Written in TypeScript with a modular, component-based architecture.

---

## 🧭 Sections

| Section | Description |
| --- | --- |
| **Landing** | Hero intro with the animated 3D character and role switcher. |
| **About** | Short bio and background. |
| **What I Do** | Interactive cards for **Develop** and **Frontend** skill sets. |
| **Career & Experience** | Timeline of internships and education. |
| **Work** | Horizontally scrolling showcase of featured projects. |
| **Tech Stack** | Interactive 3D sphere field of the technologies used. |
| **Contact** | Email, phone, and social links. |

---

## ⚙️ Tech Stack

**Core:** React 18 · TypeScript · Vite

**3D / WebGL:** Three.js · @react-three/fiber · @react-three/drei · @react-three/rapier · @react-three/postprocessing

**Animation:** GSAP · @gsap/react · ScrollTrigger

**UI:** HTML5 · CSS3 · react-icons · react-fast-marquee

---

## 📁 Project Structure

```
new_portfolio-main/
├── public/
│   ├── images/          # Tech logos & project screenshots
│   └── models/          # 3D character (.glb), HDR environment & decrypt util
├── src/
│   ├── components/
│   │   ├── Character/   # Three.js scene, lighting, animations & mouse utils
│   │   ├── styles/      # Per-component CSS
│   │   ├── utils/       # GSAP scroll setup, split text, initial FX
│   │   └── *.tsx        # Landing, About, WhatIDo, Career, Work, TechStack, Contact …
│   ├── context/         # Loading state provider
│   ├── data/            # Bone data for the character rig
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 and **npm**

### Installation

```bash
# Clone the repository
git clone https://github.com/vermaji99/new_portfolio.git
cd new_portfolio

# Install dependencies
npm install
```

### Run locally

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with `--host`. |
| `npm run build` | Type-check and build for production (`dist/`). |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint across the project. |

---

## 💼 Featured Projects

- **Jewellery Inventory Management System** — Full-stack inventory platform.
  `MongoDB · Express.js · React.js · Node.js · Redux · Tailwind CSS`
- **Local Shop Management System** — Full-stack shop manager with separate user & admin panels.
  `React.js · Node.js · Express.js · MongoDB`

---

## 📬 Contact

- **Email:** [shubhamverma66133@gmail.com](mailto:shubhamverma66133@gmail.com)
- **Phone:** [+91 73806 66971](tel:+917380666971)
- **GitHub:** [github.com/vermaji99](https://github.com/vermaji99)
- **LinkedIn:** [linkedin.com/in/shubham-vermakiet](https://www.linkedin.com/in/shubham-vermakiet/)

---

## ⚠️ Usage Notice

This project is shared for **learning purposes only**.

Please do **NOT**:
- Clone or replicate the full website or design
- Repost it with minor content changes
- Use this project for commercial/client work
- Create tutorials or content using this exact project

If you use parts of the code, you must provide proper credit linking back to the original repository.

Build your own version — don't just copy.

— **Shubham Verma**

---

## 🛠️ GSAP Plugins Note

The GSAP Club plugins in this repo are **trial versions**.
⚠️ Trial plugins cannot be used for production or hosting.

For official GSAP Club plugins, see the [GSAP Installation docs](https://gsap.com/docs/v3/Installation/).

---

## 🎨 Assets Notice

Some 3D assets included here are free to use for learning purposes. However:

- The original 3D avatar used on the live portfolio is **NOT** included in this repository.
- That avatar is a custom asset created over ~1 month and is **not** open source or available for reuse.
- Any usage, extraction, or redistribution of that avatar from the live website is strictly prohibited.

---

## 📄 License

Licensed under the **Personal Portfolio License (PPL) v1.0**.
See the [LICENSE](LICENSE) file for full details.

---

<p align="center">Designed & Developed by <strong>Shubham Verma</strong> · © 2025</p>
