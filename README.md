# Shivam Aryan's portfolio

A one-page portfolio with a particle homepage. Built with Next.js, TypeScript and three.js.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production build.

## Change the content

All text, projects, experience, education, tools and links are in `src/content.ts`.

- **Add a project:** add an entry to `projects`. Its diagram is drawn from `nodes`, placed on a 3 by 3 grid, and `edges`.
- **Add experience:** fill in `experience`. The section and its nav link appear once it has an entry.
- **Show an email:** set `site.email`. Until then, the contact section points to LinkedIn.

## Where things are

- `src/components/particles.ts`: the planet, galaxy and code shapes, and how they move
- `src/components/Hero.tsx`: loads the particles after the text is on screen
- `src/components/Diagram.tsx`: project diagrams
- `src/app/globals.css`: colours and layout
