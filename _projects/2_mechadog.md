---
layout: page
title: MechaDog
description: Quadruped patrol robot for night security and industrial-safety inspection.
importance: 2
category: work
---

A quadruped robot that runs night security patrols and industrial-safety inspections as separate operating modes, with YOLOX-S person detection on ONNX Runtime, a local VLM (Qwen2-VL-2B) for single-scene checks, LiDAR, and a FastAPI + WebSocket control dashboard. Team project of three; the original repository is PJW-1/mechadog.

- My part (I authored 127 of the project's 501 pull requests): the FastAPI/WebSocket control dashboard integration, LiDAR integration (LD19 relay firmware, mount-angle calibration, navigation integration), autonomous patrol logic, and the Korean voice assistant pipeline.
- Code (archive): [aa9800/mechadog](https://github.com/aa9800/mechadog)
