# aa9800.github.io

Personal portfolio built on the [al-folio](https://github.com/alshedivat/al-folio) Jekyll template (MIT, see `LICENSE`).

- `privacy.html` and `rclone-client.html` are plain static pages (rclone Google OAuth client homepage and privacy policy). Do not add front matter to `privacy.html`.
- Placeholders to fill in: `grep -rn "TODO(" --include=*.md --include=*.yml --include=*.html .`
- Local build: `docker compose up` (serves on http://localhost:8080).
- Deploy: `.github/workflows/deploy.yml` builds the site and pushes `_site` to the `gh-pages` branch. In the repository Pages settings, set the source to "Deploy from a branch" with `gh-pages` / `(root)`.
