# Animation Types — what NajmulMotion Studio can make, and how

Version 1.1.0 maps every common YouTube animation type to a concrete
pipeline in this framework. Read the **Status** column honestly:
✅ makeable here today · 🟡 makeable with limits · ⛔ not on this machine.

| Animation type | Pipeline / tools | Status |
|---|---|---|
| 2D story cartoon (locked rig character) | Remotion + SVG/React rig + GSAP + Rhubarb lip-sync | ✅ Core strength |
| Cut-out / bone-rig 2D | Same rig system; external: Synfig (bones, headless render), DragonBones, Rive (`@rive-app/canvas` runtime) | ✅ / 🟡 external editors are GUI tools |
| Whiteboard / doodle | Remotion stroke-draw (SVG pathLength) + hand cursor + kinetic captions | ✅ |
| Kinetic typography | GSAP + anime.js + Motion, word-by-word from faster-whisper | ✅ |
| Motion graphics / explainer | Remotion + Lottie + PixiJS particles | ✅ |
| Stick-figure / Kurzgesagt-style | Rig system + flat shapes (see claude-animation-skills styles) | ✅ |
| 3D scenes (props, rooms, camera moves) | Three.js + React Three Fiber + drei inside Remotion (`@remotion/three` style canvas capture) | ✅ Simple/stylised 3D |
| 3D game-engine scenes | Babylon.js 9 (physics, PBR, WebGPU) rendered frame-by-frame | 🟡 Heavier; use when Three.js is not enough |
| 3D character film (Pixar-style) | Blender (model/rig/animate/render, Grease Pencil for 2D-in-3D) | ⛔ Not installed: large download, GPU-class renders; documented in TOOLS.md |
| Hand-drawn frame-by-frame (Gopal Bhar / Tom & Jerry) | Krita / OpenToonz / Tahoma2D (human animator draws frames) | ⛔ Needs a human animator team; software alone does not create this |
| AI image-to-video (Wan, HunyuanVideo, LTX) | ComfyUI + GPU models | ⛔ No GPU on this VM; cloud/API only |
| AI character consistency (IP-Adapter / ControlNet) | ComfyUI + Stable Diffusion + GPU | ⛔ No GPU; use locked rig sheets instead — consistency by construction |
| Talking-head / lip-sync avatar | Rhubarb mouth shapes on rig; SadTalker/Wav2Lip need GPU | 🟡 Rig version ✅, photoreal ⛔ |
| Background removal (cutouts) | rembg (CPU, u2net/isnet models) | ✅ CPU-feasible |
| Image upscaling | Real-ESRGAN ONNX (small model, CPU tiled) or ffmpeg lanczos | 🟡 CPU slow for video; fine for stills/thumbnails |
| Sound effects / music | ffmpeg synth (tones/noise), royalty-free libraries; MusicGen needs GPU | 🟡 Basic SFX ✅, AI music ⛔ locally |
| Bangla voiceover | Piper `bn_BD-google-medium` voice; MMS-TTS Bengali (CC-BY-NC, non-commercial!) | 🟡 Works offline; expressive acting still needs cloud TTS or recording |

## Choosing a type for a story

1. **Default:** 2D locked-rig story cartoon — fastest, characters never drift.
2. **Educational/facts:** whiteboard or Kurzgesagt-style flat shapes + kinetic type.
3. **Product/room/vehicle shots:** Three.js/R3F 3D insert inside the 2D video.
4. **Game-like world:** Babylon.js scene, captured frame-by-frame.
5. **Never promise:** hand-drawn studio quality or photoreal AI video from
   this machine. Say the limit plainly before starting.

## Character consistency (why rigs beat AI here)

AI image generators redraw the character every frame, so faces/hands/outfits
drift. This framework locks one character sheet and rigs it: the same design
in every frame by construction. IP-Adapter/ControlNet reduce AI drift but
need a GPU and still do not guarantee exact hands/legs/shape.
