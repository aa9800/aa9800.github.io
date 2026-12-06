# aa9800.github.io

Portfolio site of Haedong Yeo: https://aa9800.github.io

Hand-written static HTML and CSS in `site/`, with no build step. A push to `main` that touches
`site/` runs `.github/workflows/deploy.yml`, which copies `site/` to the `gh-pages` branch that
GitHub Pages serves.

- `site/privacy.html` and `site/rclone-client.html` are kept at their old URLs on purpose.
- Fonts (Archivo, Geist Mono) are self-hosted under `site/fonts/` (SIL Open Font License).
- Preview locally: `python -m http.server -d site 8000`, then open http://localhost:8000.
