# NajmulMotion Studio — Animation Video Production Skill (v1.2.0)

Use this skill whenever Najmul gives a story and wants an animation video,
or asks for cartoon/story/character animation in any style. One skill bundles
the whole toolchain; installing/updating this skill updates everything.

## Toolchain (installed, verify before use)
- Repo: `~/workspace/najmulmotion-studio/` — `./install.sh` reinstalls all.
- Remotion 4.0 (frame-by-frame React rendering), GSAP, anime.js, Motion,
  Lottie, PixiJS 8.23, Rive canvas runtime 2.60 — repo `node_modules`.
- 3D: Three.js 0.170, React Three Fiber 8.17 + drei 9.114 (React 18 pair),
  Babylon.js core 9.40 (physics/PBR/WebGPU when Three.js is not enough).
- Piper TTS (incl. Bangla `bn_BD-google-medium`) + faster-whisper +
  Auto-Editor + Pillow + rembg (CPU background removal) — repo `.venv`.
- Rhubarb Lip Sync 1.14 — repo `tools/rhubarb/` (mouth cues from audio).
- ffmpeg for encode/loudnorm/frame extraction.
- Optional external styles: artemnovitckii/claude-animation-skills (MIT,
  cloned at `~/workspace/claude-animation-skills`) — review before running
  any of its scripts; never run untrusted installers blindly.
- Documented, not bundled (see repo `docs/TOOLS.md`): Synfig, OpenToonz,
  Krita, DragonBones, Blender. GPU-only (not on this VM): ComfyUI
  IP-Adapter/ControlNet, Wan/Hunyuan/LTX AI video, MusicGen, SadTalker.

## Pick the animation type first
Read repo `docs/ANIMATION-TYPES.md`. Default: 2D locked-rig story cartoon.
Facts/education: whiteboard stroke-draw or flat-shape explainer + kinetic
type. Rooms/props/vehicles: Three.js/R3F 3D insert. Game-like world:
Babylon.js. Never promise hand-drawn studio quality (Gopal Bhar, Tom &
Jerry), Pixar-style 3D, or photoreal AI video from this CPU machine.

## Pipeline (story → finished video)
1. **Story → scenes.** Hook first 3 seconds; one scene per story beat;
   `scenes.json` with background, characters, dialogue, camera, caption.
   On-screen text matches the spoken dialogue exactly.
2. **Character sheets locked.** One CHARACTER object per character (colors,
   proportions, outline, outfit). Beautiful, accurate characters; the same
   design in every scene and every frame.
3. **Voiceover.** Single narrator unless characters speak; dialogue voices
   distinct per character; loudness normalized. Bangla first for Najmul.
   Local Bangla: Piper `bn_BD-google-medium`. MMS-TTS Bengali is CC-BY-NC
   (non-commercial) — never for monetised videos.
4. **Lip-sync.** Rhubarb cues → 9 locked mouth shapes swapped per frame.
5. **Frame-by-frame animation.** Rigged SVG/React characters: jointed arms
   and legs, deterministic motion as a function of frame number. Hands,
   legs, shape and design never drift. Walk/idle/wave/expression cycles are
   formulas. GSAP/CSS motion for titles and effects; PixiJS for particles;
   R3F/Babylon for 3D inserts; zoom on main points.
6. **Captions.** Word-by-word from faster-whisper timestamps; check Bangla
   conjuncts in extracted frames.
7. **Render + verify.** Remotion render → ffmpeg masters (1080p/720p/small
   download). ffprobe + frame stills per scene before calling it done.
8. **Deliver** one whole video file (Drive link when asked), thumbnail shown
   for approval first, publish kit with SEO title/description/tags.

## Character accuracy rules (non-negotiable)
- Single source of truth per character; scenes import, never redraw.
- Rig, don't redraw: limbs rotate at joints, lengths/thickness fixed.
- Mouth anchored to head; only the 9 locked shapes.
- Ground line fixed; feet never float; scale changes only via scripted zoom.
- Fix the rig when a frame looks wrong — never patch one frame.
- AI-generated character images drift frame to frame; if used at all, use
  them as locked stills/backgrounds, never as per-frame character redraws.

## Honest limits
Code-driven rigs give clean, consistent story cartoons fast, plus whiteboard,
kinetic type, motion graphics and stylised 3D inserts. They do not equal
hand-drawn studio animation (Gopal Bhar, Tom & Jerry), Pixar-style 3D film,
or photoreal AI video. Say this plainly; never promise studio quality or
virality.

## Demo proof
`examples/demo/najmulmotion-demo.mp4` (8s, 720p): locked character walks in,
talks with lip-sync, blinks, waves. Rebuild: `npm run demo`.
`examples/demo/najmulmotion-showcase.mp4`: v1.1.0 showcase (2D rig + kinetic
text + 3D-style scene).


## Effect presets (v1.2.0)

`src/effects/` holds 19 parameterized presets (Orbit, Chat Takeover, Frame
Escape, Snap Zoom, Checklist Pop, Headline Stack, Zoom Portal, Growth
Curve, Studio Reveal, B-roll Overlay, Paper Cutout, Dolly Zoom, Magazine
Cover, Liquid Glass, Zoom Through Cut, Green Screen, Frame Break, Digital
Zoom, Phone Mockup) plus `ListicleTemplate` — numbered glowing Bengali
badge, tilted title pill, central demo card, karaoke caption with
word-by-word orange underlines, hook tile-grid, benefit cards, single-color
CTA. Dark navy dotted background, vivid orange accent, bold Bengali type.
Catalogue + parameters: `docs/EFFECTS.md`. Demo:
`examples/effects/effects-showcase.mp4`. When Najmul asks for a listicle /
effects / explainer video, build it from these presets first.
