# konstantinos-mavridis.github.io

The personal site of Konstantinos Mavridis, Engineering Lead & Solution Architect.
Live at <https://konstantinos-mavridis.github.io>.

It is one hand-written page with no build step, no framework and no third-party requests.
GitHub Pages serves the files as they are (`.nojekyll` turns the Jekyll build off).

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: content, metadata and structured data |
| `404.html` | The not-found page, for this site and for project sites without their own |
| `assets/css/site.css` | All styles. Colours and type are tokens in the `:root` block at the top |
| `assets/js/site.js` | The theme switch and the nav's section marker. The page works without it |
| `assets/fonts/` | Archivo and JetBrains Mono, self-hosted, with their licences |
| `assets/img/` | Portrait, project screenshots and marks, and `og.png` for link previews |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Icons |
| `robots.txt`, `sitemap.xml` | For search engines |

## Editing

Everything is in `index.html`, in page order: hero, Profile, Practice, Certifications, Work, Writing, Stack, Contact.

- **A new article**: copy an `<article class="article">` block in the Writing section.
- **A new project**: copy an `<li>` in the "More public work" list, or an `<article class="feature">` for a larger entry.
- **A new certification or course**: copy an `<li>` in the Certifications list, and add the same entry to `hasCredential` in the structured data at the top of the file.
- **The hero diagram**: the Mermaid source on the left and the drawing on the right are both plain HTML in the `<figure class="editor">` block. Keep the two in step by hand.
- **Colours and fonts**: change the tokens at the top of `assets/css/site.css`. Light and dark each have their own set.
- After a change to the page, update `lastmod` in `sitemap.xml`.

To preview locally, serve the folder and open <http://localhost:8000>:

```bash
python3 -m http.server 8000
```

## Typefaces

- The site is set in [Archivo](https://github.com/Omnibus-Type/Archivo) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License 1.1. The licence texts are in `assets/fonts/`.
- Each project's name is set in that project's own typeface and kept as outlines, so no extra font files are loaded: allograph's own wordmark (Jost Medium), Inter for MermaiDaC and LeakLab, and Playfair Display for Hue. All three are under the SIL Open Font License 1.1.

## The TOGAF badge

`assets/img/togaf-ea-practitioner-badge.webp` is The Open Group's own artwork for the "TOGAF® Enterprise Architecture Practitioner" certification, taken from its Credly badge page and only scaled down. Do not redraw or recolour it. In the hero and in the Stack section it links to the public certification listing at The Open Group. The footer carries the attribution The Open Group asks for: "TOGAF® is a registered trademark of The Open Group."

## Project sites

`/allograph/` and `/MermaiDaC/` are separate GitHub Pages project sites published from their own repositories. Nothing in this repository should use those two paths.
