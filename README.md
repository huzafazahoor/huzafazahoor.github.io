# Huzafa Zahoor — portfolio

Static site: `index.html`, `style.css`, `main.js`. No build step. Hosted on GitHub Pages.

## Preview locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

## Add a store link to a credited title

In `index.html`, add a link inside the card's `.body`, after the `.tags` line:

```html
<a class="more" href="https://play.google.com/store/apps/details?id=..." target="_blank" rel="noopener">Google Play ↗</a>
```

For the plain "Mobile titles" list, wrap the title: `<span><a href="...">Highway Frenzy</a></span>`.

## Add a playable game

**Self-hosted Unity WebGL build.** In Player Settings > WebGL > Publishing, set Compression to Gzip and turn on Decompression Fallback. Build, copy `Build/` into `games/<name>/`, and copy `games/minesweeper/index.html` there, changing the file names. Then copy the MineSweeper `<article class="card game" ...>` block in `index.html` and point `data-src` at `games/<name>/index.html`.

**itch.io embed.** Upload the WebGL zip to itch.io (Kind of project: HTML). On the game's page, open Edit game > Distribute > Embed game and copy the iframe `src` (`https://itch.io/embed-upload/<id>?color=...`). Use that URL as the card's `data-src`.

## Deploy

```bash
git add -A
git commit -m "Update portfolio"
git push
```

GitHub Pages republishes in about a minute.
