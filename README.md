# GYM — Your Fitness Journey

A responsive 4-day workout plan web application built with React and Vite, featuring exercise demonstration GIFs, an interactive carousel, and a Dark/Light theme switcher.

**Live Demo:** https://nisaan-gym.netlify.app/

## Features

- **3 Fitness Levels & 4-Day Split**: Switch between **Beginner**, **Intermediate**, and **Experience** plans, each organized into **Day 1 – Day 4** routines with targeted muscle-group labels, sets/reps badges, and form cues.
- **Exercise GIF Carousel**: Smooth horizontal carousel supporting touch swipe, mouse drag, keyboard navigation (`ArrowLeft` / `ArrowRight`), previous/next buttons, and pagination dots.
- **Local Exercise GIF Assets**: 44 exercise demonstration GIFs stored locally under `public/assets/exercises/` and referenced via `gitUrl` on each exercise item.
- **Dark / Light Theme Switch**: Persistent theme toggle (`localStorage` key `gym-theme`) at the bottom-left that switches page gradients, typography/accent colors, and exercise GIF blending between Dark (slate & gold) and Light modes.
- **Custom Branding**: Dumbbell SVG favicon (`public/favicon.svg`) and animated header GIF (`public/gym-bg.gif`).

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`@vitejs/plugin-react`)
- **ESLint** (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the project

## Project Structure

```text
├── index.html                  # App entry HTML & dumbbell favicon
├── package.json                # Dependencies & npm scripts
├── public/
│   ├── favicon.svg             # Dumbbell SVG favicon
│   ├── gym-bg.gif              # Header workout animation
│   └── assets/exercises/       # Downloaded exercise demonstration GIFs
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Workout data, carousel, and theme switch
    └── App.css                 # Responsive layout, theme variables, and carousel styles
```
