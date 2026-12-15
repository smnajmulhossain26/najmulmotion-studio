# 🎬 NajmulMotion Studio

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.2.0-brightgreen)](docs/ANIMATION-TYPES.md)
[![Remotion](https://img.shields.io/badge/Remotion-4.0-blue)](https://www.remotion.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88ce02)](https://gsap.com)
[![Three.js](https://img.shields.io/badge/Three.js-3D-black)](https://threejs.org)
[![Piper TTS](https://img.shields.io/badge/Piper-TTS-orange)](https://github.com/rhasspy/piper)
[![Rhubarb](https://img.shields.io/badge/Rhubarb-Lip--Sync-purple)](https://github.com/DanielSWolf/rhubarb-lip-sync)
[![ffmpeg](https://img.shields.io/badge/ffmpeg-8.1-007808)](https://ffmpeg.org)

**One open-source framework that turns a story into a finished animation video** — scenes, locked character sheets, voiceover, lip-sync, frame-by-frame character animation, captions and final render, all from code. **v1.2.0 adds a 19-effect preset library + listicle template** (orbit, snap zoom, chat takeover, growth curve, frame break… — see [`docs/EFFECTS.md`](docs/EFFECTS.md)); v1.1.0 added every practical animation type: 2D rig cartoons, whiteboard, kinetic typography, motion graphics, Rive, PixiJS particles, and real 3D scenes with Three.js / React Three Fiber / Babylon.js.

Created by **SM Najmul Hossain** (Dhaka International University, CSE) — built so anyone can make story animation videos for YouTube, Facebook and Reels without a studio.

```
Story ─► Scenes ─► Character Sheets ─► Voiceover ─► Lip-Sync ─► Animation ─► Render
         (JSON)     (locked design)     (Piper)      (Rhubarb)   (Remotion    (ffmpeg)
                                                                    + GSAP/3D)
```

## 🎞️ Demo

https://github.com/user-attachments/assets/5e83fc89-0292-4437-bc98-07b8d016734f

`examples/effects/effects-showcase.mp4` — **v1.2.0: all 19 effect presets in ~45 seconds**, listicle style with Bengali badges and karaoke captions.

`examples/demo/najmulmotion-showcase.mp4` — the v1.1.0 showcase: locked 2D rig character, kinetic motion text, and a rotating 3D-style scene in one short clip. The original 8-second lip-sync demo is `examples/demo/najmulmotion-demo.mp4`.

🎬 Story demo (2:59): [Dui Bondhu, Ek Beton](examples/story-01/najmulmotion-story-01-720p.mp4) — full animated money-habit story made with NajmulMotion.

## 🎬 Effect presets (v1.2.0)

19 parameterized Remotion presets in `src/effects/` — Orbit, Chat Takeover,
Frame Escape, Snap Zoom, Checklist Pop, Headline Stack, Zoom Portal,
Growth Curve, Studio Reveal, B-roll Overlay, Paper Cutout, Dolly Zoom,
Magazine Cover, Liquid Glass, Zoom Through Cut, Green Screen, Frame Break,
Digital Zoom, Phone Mockup — plus the **listicle template system**
(numbered glowing Bengali badge, tilted title pill, karaoke caption,
hook tile-grid, benefit cards, CTA end card). Full catalogue:
[`docs/EFFECTS.md`](docs/EFFECTS.md).

## ✨ What's inside

| Stage | Tool | What it does |
|---|---|---|
| Animation engine | **Remotion 4.0** | React components rendered frame-by-frame to MP4 |
| Motion design | **GSAP 3.15**, anime.js 4.5, Motion 11, Lottie | Easing, timelines, CSS/JS animation |
| 2D WebGL | **PixiJS 8.23**, **Rive runtime 2.60** | Particles, filters, state-machine animation |
| 3D scenes | **Three.js**, **React Three Fiber 8.17 + drei**, **Babylon.js 9.40** | Stylised 3D rooms/props/camera, physics, PBR |
| Voiceover | **Piper TTS 1.9** (incl. Bangla voice) | Offline neural voices, no API key |
| Lip-sync | **Rhubarb Lip Sync 1.14** | Audio → mouth-shape cues (A–F + G/H/X) |
| Subtitles | **faster-whisper 1.2** | Word-level timestamps for captions |
| Cutouts | **rembg** (CPU) | Background removal, transparent characters |
| Smart cuts | **Auto-Editor 31** | Silence removal, pacing |
| Encode | **ffmpeg 8.1** | Final H.264/AAC master + download versions |
| Style skills | claude-animation-skills (external, MIT) | Optional reel styles: Kurzgesagt, stick-figure, low-poly… |

Which animation type should you pick? See the honest capability map:
[`docs/ANIMATION-TYPES.md`](docs/ANIMATION-TYPES.md) ·
Full toolchain: [`docs/TOOLS.md`](docs/TOOLS.md)

## 🚀 Quick start

```bash
git clone https://github.com/smnajmulhossain26/najmulmotion-studio.git
cd najmulmotion-studio
./install.sh        # installs everything: Node libs, Python voice tools, Rhubarb
npm run demo        # renders examples/demo/najmulmotion-demo.mp4
npm run studio      # open Remotion Studio to preview/edit scenes
```

Requirements: Node.js 18+, Python 3.10+, ffmpeg. Everything runs on CPU —
no GPU needed for the core pipeline.

## 🧍 Character consistency rules (the heart of the framework)

Animation breaks when a character's face, hands, legs or outfit drift between frames. NajmulMotion locks the design:

1. **One character sheet = single source of truth.** Colors, proportions, outline width, hair, outfit live in one `CHARACTER` object (`src/Demo.tsx`). Every scene imports it — nothing is redrawn freehand.
2. **Rig, don't redraw.** Characters are SVG/React rigs: head, torso, arms and legs are jointed parts. Movement = joint angles as a deterministic function of the frame number, so hands/legs/shape stay exact in every frame.
3. **Mouth shapes are data.** Rhubarb cues pick from 9 locked mouth shapes; the mouth can never morph into a different face.
4. **Walk/idle/wave cycles are formulas** (sine-based, loopable), not per-frame guesses.
5. **Verify frames before delivery:** extract stills at scene starts/middles/ends and eyeball character, captions and lip-sync.

See [`docs/CHARACTER-CONSISTENCY.md`](docs/CHARACTER-CONSISTENCY.md) and [`docs/PIPELINE.md`](docs/PIPELINE.md).

## 📖 Make your own story video

1. Write the story; split it into scenes in `templates/scenes.template.json`.
2. Define each character once in a character sheet (see template).
3. Generate voiceover per scene with Piper (or your own recorded/AI voice).
4. Run Rhubarb on each voice file → mouth cues JSON.
5. Build one Remotion composition per scene: rigged characters + backgrounds + captions timed to the voice. Add 3D inserts (R3F/Babylon), whiteboard strokes or kinetic type where the story needs them.
6. Render with Remotion, encode masters with ffmpeg.

Full walkthrough: [`docs/PIPELINE.md`](docs/PIPELINE.md) · Agent skill: [`SKILL.md`](SKILL.md)

## ⚠️ Honest limits

This is a code-driven pipeline. It produces clean, consistent cartoon story videos, whiteboard/kinetic explainers and stylised 3D inserts (the style of many successful Bangla/English story channels), but it is **not** a hand-drawn studio pipeline like Gopal Bhar or Tom & Jerry — those use teams of animators drawing thousands of frames — and it is not Pixar-style 3D character film or photoreal AI video, which need Blender artists / GPUs. What you get here: accurate locked characters, correct hands/legs/shape every frame, synced dialogue and fast turnaround from a written story. The full capability matrix is in [`docs/ANIMATION-TYPES.md`](docs/ANIMATION-TYPES.md).

## 🤝 Contributing

Issues and pull requests welcome. New character rigs, backgrounds, voices and scene templates especially.

## 📄 License

MIT © 2026 SM Najmul Hossain. Remotion is free for individuals and small teams; larger companies need a Remotion company licence.
