# Portfolio

A personal, one-page portfolio featuring an interactive particle-based hero section, project showcases, and a minimal, modern design.

Built with **Next.js, TypeScript, and Three.js**.

## Getting Started

Clone the repository, install dependencies, and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

To create a production build:

```bash
npm run build
```

## Customizing Content

All portfolio content is centralized in `src/content.ts`, making it easy to update without modifying the UI components.

You can customize:

- **Projects:** Add entries to `projects`. Each project includes a diagram generated from its `nodes` and `edges`, arranged on a 3 × 3 grid.
- **Experience:** Add entries to `experience`. The experience section and its navigation link appear automatically when content is available.
- **Education & Tools:** Update your educational background and technical skills.
- **Contact & Links:** Configure your email, LinkedIn, and other social or professional links through `site`.

If no email is configured, the contact section falls back to your LinkedIn profile.

## Project Structure

| File | Description |
|---|---|
| `src/content.ts` | Centralized portfolio content and configuration |
| `src/components/particles.ts` | Three.js particle system, including planet, galaxy, and code-inspired shapes |
| `src/components/Hero.tsx` | Hero section and lazy loading of the particle animation |
| `src/components/Diagram.tsx` | Visual diagrams for project showcases |
| `src/app/globals.css` | Global styles, colors, typography, and layout |

## Tech Stack

- **Next.js** – React framework
- **TypeScript** – Type-safe development
- **Three.js** – Interactive 3D particle animations