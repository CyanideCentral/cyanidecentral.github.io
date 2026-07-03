# Personal QR Builder

A small static web app for generating polished QR codes with a center icon. It works well for GitHub profiles, arXiv papers, project pages, personal websites, and presentation slides.

## Features

- Live QR preview
- GitHub, arXiv, link, and no-icon presets
- Custom PNG, JPEG, SVG, or WebP center icon upload
- Dot, corner, accent, and background styling
- PNG and SVG export
- No build step required

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Publish with GitHub Pages

1. Create a new public repository on GitHub.
2. Push these files to the repository.
3. In the repository settings, enable GitHub Pages from the main branch.
