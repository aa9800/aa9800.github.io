# aa9800.github.io

Personal portfolio site of Haedong Yeo — **[aa9800.github.io](https://aa9800.github.io)**.  
Hand-written static HTML, CSS, and vanilla JS under [`site/`](site/), with no build step, deployed to GitHub Pages via GitHub Actions.

> **한국어 요약**: 생명공학과 컴퓨터공학을 복수전공하며 엣지 Physical AI 로봇과 웹 소프트웨어를 만드는 여해동의 포트폴리오 사이트 저장소입니다. 빌드 도구 없이 [`site/`](site/) 아래 정적 HTML·CSS·바닐라 JS로 작성되어 있으며, `main` 브랜치에 `site/` 또는 `.github/workflows/deploy.yml` 변경을 푸시하거나 `main`에서 수동 실행하면 GitHub Actions가 `site/`를 `gh-pages` 브랜치로 배포합니다.

---

## Featured Projects

| Project | Role / Share | Key Numbers & Highlights | Link |
| --- | --- | --- | --- |
| **LabKeeper** | Team of 2 (`81%` surviving lines by `git blame`) — Pi robot software, edge vision, Isaac Sim digital twin, admin/safety, Supabase backend | YOLO11 nano on NCNN (10 lab items + person); `25.6` FPS measured on Raspberry Pi 5 (320 input, 2 threads); runs at `10` FPS AI for thermal headroom | [aa9800/LabBot](https://github.com/aa9800/LabBot) |
| **MechaDog** | Team of 3 (`127/501` PRs authored) — FastAPI/WebSocket dashboard integration, LD19 LiDAR relay & calibration, patrol logic, Korean voice assistant | `10` Hz control command link; fail-safe latches after `600` ms without a valid command; full 4-zone demo route in ~`6` min (`2026-10-06`) | [3-minute demo video](https://github.com/PJW-1/mechadog/releases/tag/demo-final) |
| **NPU On-Device** | Team of 3 (`1 of 3 Pis`) — food Pi: data, training, ONNX/INT8 HEF compile for Hailo-8L, ByteTrack & zone counting | YOLOv8s (15 classes, INT8 HEF); mAP50 `58.8%` (V4: `31.9%`, GPU FP32 before HEF compile on Open Images 13-class single-object photos); NPU `18.7` ms vs CPU `391` ms/frame, `30` FPS with camera; not yet evaluated in a real refrigerator | [aa9800/npu-on-device](https://github.com/aa9800/npu-on-device) |
| **Sillage** | Solo | Fragrance-blending web app; up to 3 notes/stage from 35 mixed in OKLab; RAG over `55` perfumes (LLM picks only from those); MCP server (perfume search, note lookup, weather) | [aa9800/Sillage](https://github.com/aa9800/Sillage) |
| **Study Archive** | Solo | Personal coursework archive (React, TypeScript, Express); commits and pushes via local `git` CLI so no token reaches the browser | [aa9800/Mirea](https://github.com/aa9800/Mirea) |
| **TripFlow** | Graduation team project (`team lead`): planning and the content and UX design. 2026 solo public rework (security fixes, tests, Docker Compose, KO/EN UI, redesign, daily API caps): AI coding tools (Claude Code, agy) wrote the code; I set the direction and reviewed every change | Turns YouTube travel video subtitles (`yt-dlp`, rules + optional Gemini) into map-checked place candidates (Kakao Maps in Korea, Google Maps abroad) for manual day-by-day planning, route/time checks, and community sharing | [aa9800/travel-planner](https://github.com/aa9800/travel-planner) |

### Preview

| LabKeeper Digital Twin | MechaDog 3D Control Dashboard |
| :---: | :---: |
| ![LabKeeper digital twin top view](site/img/labkeeper-twin.jpg) | ![MechaDog 3D control dashboard](site/img/mechadog-twin.jpg) |
| *Sample inventory from repo seed files via local mock, robot offline.* | *Built-in example scene, no robot connected.* |

| Sillage Atelier | Study Archive Detail |
| :---: | :---: |
| ![Sillage atelier](site/img/sillage-atelier.jpg) | ![Study Archive entry detail](site/img/archive-detail.jpg) |
| *Captured in demo mode without an OpenAI key.* | *Running on real coursework entries.* |

---

## Tech Stack & Structure

- **Frontend**: Hand-written static HTML5, CSS3 (sticky rail layout, contribution share bars, original aspect-ratio screenshot trays, tabular spec lists), and vanilla JS ([`site/rail.js`](site/rail.js)) — no framework, no bundler, no build step.
- **Typography**: Self-hosted variable fonts under [`site/fonts/`](site/fonts/) — Archivo ([`OFL-Archivo.txt`](site/fonts/OFL-Archivo.txt)) and Geist Mono ([`OFL-GeistMono.txt`](site/fonts/OFL-GeistMono.txt)), licensed under the SIL Open Font License.
- **Deployment**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`JamesIves/github-pages-deploy-action@v4`).

```text
.
├── .github/workflows/deploy.yml   # Deploys site/ to gh-pages on site/ or workflow changes to main (or manual run on main)
└── site/
    ├── index.html                 # Main portfolio page
    ├── style.css                  # Layout, typography, share bars, responsive rules
    ├── rail.js                    # Active-section tracking & share bar animation
    ├── 404.html                   # Custom 404 page
    ├── robots.txt                 # Crawler policy
    ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
    ├── fonts/                     # Self-hosted Archivo & Geist Mono woff2 + OFL licenses
    ├── img/                       # Original aspect-ratio project images (13 JPEGs)
    ├── projects/                  # Legacy URL redirect stubs (/projects/* -> /#*)
    ├── privacy.html               # Preserved legacy page
    └── rclone-client.html         # Preserved legacy page
```

---

## Local Preview & Deployment

### Preview locally

No project dependencies or build step are required. Serve `site/` with any static HTTP server (for example, using Python 3):

```bash
python3 -m http.server -d site 8000
```

Then open `http://localhost:8000`.

### Deploy

Pushing changes under `site/` or `.github/workflows/deploy.yml` to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), copying `site/` to the `gh-pages` branch served by GitHub Pages. It can also be triggered manually via `workflow_dispatch`, where the deploy step runs only when the `main` branch is selected (`github.ref == 'refs/heads/main'`).

---

## Limitations & Notes

- **Screenshot conditions**:
  - **LabKeeper** screenshots show sample inventory from the repo seed files through a local mock with the robot offline (the `LIVE` badges reflect the wired data source name).
  - **MechaDog** dashboard screenshot shows the built-in example scene with no robot connected; the robot photo ([`site/img/mechadog-robot.jpg`](site/img/mechadog-robot.jpg)) is a frame from the team's demo video.
  - **NPU On-Device** chart ([`site/img/npu-v5-ap50.jpg`](site/img/npu-v5-ap50.jpg)) shows V5 YOLOv8s per-class AP50 measured in GPU FP32 before HEF compile on Open Images single-object photos (13 classes; eggplant and onion not in that set), alongside the team's system diagram ([`site/img/npu-system.jpg`](site/img/npu-system.jpg)); not yet evaluated with real food in a real refrigerator.
  - **Sillage** screenshots were captured in demo mode without an OpenAI key.
  - **Study Archive** screenshots were captured on real coursework entries.
  - **TripFlow** screenshots were captured in the local dev environment (English UI): the place extractor used a free-tier map key on a Japan video example, and the day-by-day planner was captured without an external map key so the live map falls back to a schematic route view.
- **Share bar definitions**: LabKeeper (`81%`) reflects surviving lines by `git blame`; MechaDog (`127/501`) reflects pull requests authored; NPU On-Device (`1 of 3 Pis`) reflects the food Pi built by me; TripFlow (`team lead`) leaves the share bar empty because coding ownership was not strictly split. Without JavaScript, share bars default to full display (`--fill: 1`).
- **Preserved URLs**: [`site/privacy.html`](site/privacy.html), [`site/rclone-client.html`](site/rclone-client.html), and the redirect stubs under [`site/projects/`](site/projects/) are intentionally kept at their existing paths.

---

## Role

This portfolio repository (`aa9800.github.io`) is maintained solo by Haedong Yeo, with documentation and page presentation drafted and refined using AI tools (agy, Claude). Individual project team sizes and personal contributions are listed in the [Featured Projects](#featured-projects) table and on the live site.
