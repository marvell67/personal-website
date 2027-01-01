# Marvell Julio Chai: Personal Website

Static site: HTML, CSS, and vanilla JavaScript. No build step, no dependencies.

## Preview locally

Double-click `index.html`, or run a local server from this folder:

    python -m http.server 8000

Then open http://localhost:8000

## Edit

| What | Where |
|---|---|
| Photo | replace `assets/images/profile.webp` |
| Project screenshot | replace `assets/images/project-placeholder.svg` and update `src` and `alt` |
| Project details | the `To be added` fields in `index.html` |
| New project | copy the `<article class="project">` and its `<dialog>` |
| Colors | variables at the top of `css/style.css` |

## Deploy with GitHub Pages

1. Push these files to the `main` branch.
2. On GitHub: Settings, then Pages.
3. Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site appears at https://marvell67.github.io/Personal-Website/

## Credits

Font: Plus Jakarta Sans (SIL OFL, see `assets/fonts`). Icons: Simple Icons and Devicon.
