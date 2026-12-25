# Bilal Rasheed, portfolio

The personal site of Muhammad Bilal Rasheed, a full stack and AI developer in Karachi.

![Landing screen](screenshots/landing.jpg)

## Features

- **A 3D figure that travels with you.** It turns to the cursor, moves through the page and dissolves into the career timeline. Add a portrait photo and the figure becomes that photo.
- **Stretching headline.** The letters widen near the pointer and their neighbours give up the room.
- **Projects on real devices.** Each laptop opens on scroll, and pointing at a project scrolls the live page inside the laptop and phone.
- **Skills you can read.** Every skill has its name and real logo. They are grouped by frontend, backend, databases, AI, and deployment and tools.
- Works on phones and tablets, and respects the reduced motion setting.

![Technical skills](screenshots/stack.jpg)
![Project](screenshots/project.jpg)

## Tech stack

React, TypeScript, Vite, Three.js, GSAP ScrollTrigger, Lenis.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
```

## Adding photos

Put images in `src/photos/`:

- `portrait.png` or `portrait.webp`, head and shoulders with the background removed, replaces the 3D figure.
- Every other image appears in the photo section. Without any, that section is hidden.

## Project structure

```
src/
  data.ts          text, links, projects and timeline
  stack.ts         the skills and their groups
  figure.ts        the Three.js figure
  motion.ts        smooth scroll and scroll animations
  StretchWord.tsx  the stretching headline
  sections/        one file per section
public/            resume PDF and project screenshots
```
