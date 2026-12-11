# Huzafa Zahoor — portfolio

Built with [Astro](https://astro.build) and Tailwind CSS, starting from Ryan Fitzgerald's
[DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template (MIT, see
`TEMPLATE-LICENSE.md`). Hosted on GitHub Pages.

- `src/config.ts`: all the words on the site (about, games, shipped work, experience).
- `src/pages/index.astro`: the home page.
- `src/pages/games/index.astro`: the Games page. It loads every game in order, lightest
  first, starting the next once the one above reports it's ready.
- `public/games/<name>/`: the Unity WebGL builds, served as they are.

## Preview locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` writes the finished site to `dist/`.

## Add a playable game

1. In Unity, set Player Settings > WebGL > Publishing > Compression to Gzip and turn on
   Decompression Fallback. Build it.
2. Copy `Build/` into `public/games/<name>/`, and copy `public/games/minesweeper/index.html`
   there, changing the file names. Keep its `tellHost` calls: the Games page waits for
   `ready` before loading the next game.
3. Add the game to `games` in `src/config.ts`, with its download size in `sizeMb` (the
   page sorts by it) and its background colour, so the frame blends into the page.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it in a
couple of minutes (repo Settings > Pages > Source is "GitHub Actions").
