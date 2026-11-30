# juliepocta.com

Julie Pocta's portfolio: a plain static site for GitHub Pages. No build step, no Jekyll.

## Pages
- `index.html`: home
- `work/`: the work grid, plus one folder per project
- `illo/`: illustrations

## Files
- `assets/css/style.css`: colors and fonts are at the top
- `assets/js/site.js`: the image lightbox and the wavy "find me on social" text
- `assets/img/`: all images, one folder per page/project
- `assets/Resume_JuliePocta.pdf`: the resume linked from the home page

## Editing
Edit the HTML files directly. Each project page is `work/<project>/index.html`.
To add an image to a gallery, copy one of the existing `<a href="..."><img ...></a>` lines.

## Previewing changes
Every branch and pull request gets its own Cloudflare preview link
(`<branch>.juliepocta.pages.dev`, shown on the pull request). Check it, then merge.
Merging to `main` updates the live site on GitHub Pages.
`_headers` keeps the preview links out of search engines; GitHub Pages ignores it.
