# aa9800.github.io

Personal portfolio site of Haedong Yeo — **[aa9800.github.io](https://aa9800.github.io)**.  
Hand-written static HTML, CSS, and vanilla JS under [`site/`](site/), with no build step, deployed to GitHub Pages via GitHub Actions.

> **한국어 요약**: 순찰 로봇(실물과 Isaac Sim)과 작은 기기에서 돌아가는 AI를 만드는 여해동의 포트폴리오 사이트 저장소입니다. 빌드 도구 없이 [`site/`](site/) 아래 정적 HTML·CSS·바닐라 JS로 작성되어 있으며, `main` 브랜치에 `site/` 또는 `.github/workflows/deploy.yml` 변경을 푸시하거나 `main`에서 수동 실행하면 GitHub Actions가 `site/`를 `gh-pages` 브랜치로 배포합니다.

---

## Featured Projects

| Project | Role / Share | Key Numbers & Highlights | Link |
| --- | --- | --- | --- |
| **MechaDog** | Team of 3: LiDAR localization on a saved map (first version by a teammate) and route following, LD19 relay firmware, LiDAR map to Isaac Sim, dashboard integration, Korean voice assistant | Excellence Award (우수상), December 2026; full 4-zone demo route in ~`6` min (`2026-10-06`); fail-safe after `600` ms without a valid command | [3-minute demo video](https://github.com/PJW-1/mechadog/releases/tag/demo-final) |
| **LabKeeper** | Team of 2: the Isaac Sim lab and simulated robot, software and vision on the real robot, backend | `14 × 26 m` virtual lab built as a USD scene; one simulated 23-point patrol lap ended `0.16 m` from its start ([measurement](https://github.com/aa9800/LabBot/blob/main/docs/measurements/2026-12-22-isaac-patrol.md)); `25.6` FPS on Raspberry Pi 5 with an earlier 11-class YOLO11n (NCNN, 320 input, 2 threads) | [aa9800/LabBot](https://github.com/aa9800/LabBot) |
| **TripFlow** | Graduation project: planned and built it myself, with a little help from a friend, using AI coding tools (Claude Code and agy) along the way | Picks places out of YouTube travel video subtitles (optional Gemini plus text rules), checks them on Kakao Maps or Google Maps, and orders the chosen places with local search and simulated annealing ([extraction report](https://github.com/aa9800/travel-planner/blob/main/docs/experiments/2026-12-11_algorithm-comparison_result.md), [itinerary report](https://github.com/aa9800/travel-planner/blob/main/docs/experiments/2026-12-11_realistic-itinerary_result.md)) | [aa9800/travel-planner](https://github.com/aa9800/travel-planner) |
| **NPU On-Device** | Team of 3 (`1 of 3 Pis`) — food Pi: data, training, ONNX/INT8 HEF compile for Hailo-8L, ByteTrack & zone counting | YOLOv8s (15 classes, INT8 HEF); mAP50 `58.8%` (V4: `31.9%`, GPU FP32 before HEF compile on Open Images 13-class single-object photos); NPU `18.7` ms vs CPU `391` ms/frame, `30` FPS with camera; not yet evaluated in a real refrigerator | [aa9800/npu-on-device](https://github.com/aa9800/npu-on-device) |
| **Sillage** | Solo | Fragrance-blending web app; up to 3 notes/stage from 35 mixed in OKLab; RAG over `55` perfumes (LLM picks only from those); MCP server (perfume search, note lookup, weather) | [aa9800/Sillage](https://github.com/aa9800/Sillage) |
| **Study Archive** | Solo | Personal coursework archive (React, TypeScript, Express); commits and pushes via local `git` CLI so no token reaches the browser | [aa9800/Mirea](https://github.com/aa9800/Mirea) |

### Preview

| Share image | The simulated robot |
| :---: | :---: |
| ![Share image with the MechaDog robot and its LiDAR patrol map](site/img/og.jpg) | ![Isaac Sim render of the LabKeeper robot](site/img/labkeeper-sim.jpg) |

---

## Tech Stack & Structure

- **Frontend**: Hand-written static HTML5 and CSS3, plus vanilla JS ([`site/lap.js`](site/lap.js)) that replays the recorded LabKeeper patrol lap. Each project shows its key points first; the rest opens with a native `<details>` element. No framework, no bundler, no build step.
- **Colours**: Taken from the Isaac Sim lab: floor, bench top, robot body and the green Pi deck.
- **Typography**: Self-hosted variable font Archivo under [`site/fonts/`](site/fonts/), using its wide widths for headings ([`OFL-Archivo.txt`](site/fonts/OFL-Archivo.txt), SIL Open Font License).
- **Deployment**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`JamesIves/github-pages-deploy-action@v4`).

```text
.
├── .github/workflows/deploy.yml   # Deploys site/ to gh-pages on site/ or workflow changes to main (or manual run on main)
└── site/
    ├── index.html                 # Main portfolio page
    ├── style.css                  # Colours, type, layout, responsive rules
    ├── lap.js                     # Replays the recorded patrol lap
    ├── favicon.svg                # Site icon
    ├── 404.html                   # Custom 404 page
    ├── robots.txt                 # Crawler policy
    ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
    ├── fonts/                     # Self-hosted Archivo woff2 + OFL license
    ├── img/                       # Project images, the lab plan and the 1200x630 share image og.jpg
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
  - **LabKeeper** screenshot shows sample inventory from the repo seed files through a local mock with the robot offline (the `LIVE` badges reflect the wired data source name).
  - **MechaDog** dashboard screenshot shows the built-in example scene with no robot connected; the robot photo ([`site/img/mechadog-robot.jpg`](site/img/mechadog-robot.jpg)) is a frame from the team's demo video.
  - **NPU On-Device** chart (built in HTML) shows V5 YOLOv8s per-class AP50 measured in GPU FP32 before HEF compile on Open Images single-object photos (13 classes; eggplant and onion not in that set), alongside the team's system diagram ([`site/img/npu-system.jpg`](site/img/npu-system.jpg)); not yet evaluated with real food in a real refrigerator.
  - **Sillage** screenshot was captured in demo mode without an OpenAI key.
  - **TripFlow** planner screenshot was captured in the local dev environment (English UI) without an external map key, so the live map falls back to a schematic route view.
  - **Study Archive** is listed without a screenshot on the site.
- **MechaDog map** ([`site/img/mechadog-map.svg`](site/img/mechadog-map.svg)): drawn from the saved LiDAR map and patrol route in the mechadog repo (`maps/home_20261006_remap2`). The line is the planned route, not a logged position.
- **Patrol lap**: The green line is the logged position of the simulated robot. The robot is kinematic, so wheel slip and friction are not simulated. The robot marker is drawn larger than scale. Without JavaScript the whole route is shown.
- **Preserved URLs**: [`site/privacy.html`](site/privacy.html), [`site/rclone-client.html`](site/rclone-client.html), and the redirect stubs under [`site/projects/`](site/projects/) are intentionally kept at their existing paths.

---

## Role

This portfolio repository (`aa9800.github.io`) is maintained solo by Haedong Yeo, with documentation and page presentation drafted and refined using AI tools (agy, Claude). Individual project team sizes and personal contributions are listed in the [Featured Projects](#featured-projects) table and on the live site.
