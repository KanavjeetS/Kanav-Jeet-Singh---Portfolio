# Kanav Jeet Singh — Cinematic AI Engineer Portfolio

This is a premium, high-fidelity portfolio website engineered for **Kanav Jeet Singh**, Applied AI Engineer. It utilizes Next.js 14+ App Router, Tailwind CSS (v4), Framer Motion, Anime.js, Three.js, and procedural HTML5 Canvas animations.

---

## 🚀 Key Visual & Animation Features

1. **Cinematic Hero:** Features a sticky fullscreen backdrop featuring `hero-video.mp4` paired with an ambient blurred clone. Includes volume level controls with fade-out sound guides.
2. **Generative Scroll Timeline:** Pinned section utilizing custom-coded HTML5 Canvas drawing orbit paths, connecting broker nodes, and system metrics synced 1:1 with scroll percentage brackets.
3. **Bento Grid Stack:** Displays asymmetric glassmorphic skill cards staggered in from the center using an Anime.js grid stagger, featuring animated proficiency ring arcs.
4. **Vertical Scroll Timeline:** Renders a vertical path that physically draws its stroke dynamically on scroll, with spring-bouncing node triggers and slide-in milestone cards.
5. **Horizontal Carousel:** Showcases flagship deployments with mouse-tracking 3D perspective rotation matrix tilts and expandable details modal layers.
6. **Custom Magnetic Cursor:** Tracks movement using optimized `requestAnimationFrame` hooks, attracting or repelling cursor vectors near links, buttons, and card borders.

---

## 🛠️ Technology Stack

* **Framework:** Next.js 16.2 (App Router)
* **Styling:** Tailwind CSS v4 + @tailwindcss/postcss
* **Animation 1:** Anime.js v4.4 (timelines, staggered grids)
* **Animation 2:** Framer Motion v12.4 (modal expansions, layout transitions)
* **3D Layer:** Three.js (drifting ambient particles in Hero background)
* **Icons:** Lucide React

---

## 📦 Getting Started

### 1. Install Dependencies

Ensure you have Node.js installed. In the project root, run:

```bash
npm install
```

### 2. Run the Development Server

Start the development server locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the cinematic portfolio.

### 3. Build for Production

Compile and optimize the production bundle:

```bash
npm run build
```

---

## 📂 Project Architecture

```
/
├── app/
│   ├── layout.js       # Global fonts (Inter + Space Grotesk), Contexts, Meta
│   ├── page.js         # Core Single Page assembler with Dynamic Lazy Loading
│   └── globals.css     # Premium lighting keyframes, custom cursor, scrollbars
├── components/
│   ├── AppContext.jsx  # Context sharing active sections & sound states
│   ├── MagneticCursor/ # requestAnimationFrame cursor physics
│   ├── CinematicLayer/ # 3D Three.js particle field with garbage collection
│   ├── Navigation/     # Sticky backdrop-blurred nav with sliding indicator
│   ├── Hero/           # Multi-layered video layout & entry timelines
│   ├── About/          # Generative scroll canvas & fading content text
│   ├── Skills/         # Asymmetric bento grid with progressive SVG circles
│   ├── Experience/     # Scroll-drawn SVG timeline paths & slide cards
│   ├── Projects/       # Perspective tilt carousel & overlay detail cards
│   ├── Achievements/   # Automated count-up metrics & completion sparkles
│   └── Contact/        # Letter blur entrances & clip copy controllers
├── public/
│   └── hero-video.mp4  # AI talking-head source video
└── package.json
```

---

## 🌟 Deploy on Vercel

The application is fully configured and ready for zero-downtime deployment on the Vercel Platform:

1. Push the code repository to GitHub/GitLab.
2. Link the repository to your Vercel Dashboard.
3. Vercel will automatically detect Next.js and build it.
