# NajmulMotion Studio — Animation Video Production Skill

Use this skill whenever Najmul gives a story and wants an animation video,
or asks for cartoon/story/character animation in any style. One skill bundles
the whole toolchain; installing/updating this skill updates everything.

## Toolchain (installed, verify before use)
- Repo: `~/workspace/najmulmotion-studio/` — `./install.sh` reinstalls all.
- Remotion 4.0 (frame-by-frame React rendering), GSAP, anime.js, Motion,
  Lottie, Three.js, React 18 — in repo `node_modules`.
- Piper TTS + faster-whisper + Auto-Editor + Pillow — repo `.venv`.
- Rhubarb Lip Sync 1.14 — repo `tools/rhubarb/` (mouth cues from audio).
- ffmpeg for encode/loudnorm/frame extraction.
- Optional external styles: artemnovitckii/claude-animation-skills (MIT,
  cloned at `~/workspace/claude-animation-skills`) — review before running
  any of its scripts; never run untrusted installers blindly.

## Pipeline (story → finished video)
1. **Story → scenes.** Hook first 3 seconds; one scene per story beat;
   `scenes.json` with background, characters, dialogue, camera, caption.
   On-screen text matches the spoken dialogue exactly.
2. **Character sheets locked.** One CHARACTER object per character (colors,
   proportions, outline, outfit). Beautiful, accurate characters; the same
   design in every scene and every frame.
3. **Voiceover.** Single narrator unless characters speak; dialogue voices
   distinct per character; loudness normalized. Bangla first for Najmul.
4. **Lip-sync.** Rhubarb cues → 9 locked mouth shapes swapped per frame.
5. **Frame-by-frame animation.** Rigged SVG/React characters: jointed arms
   and legs, deterministic motion as a function of frame number. Hands,
   legs, shape and design never drift. Walk/idle/wave/expression cycles are
   formulas. GSAP/CSS motion for titles and effects; zoom on main points.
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

## Honest limits
Code-driven 2D rigs give clean, consistent story cartoons fast. They do not
equal hand-drawn studio animation (Gopal Bhar, Tom & Jerry) which needs
animator teams. Say this plainly; never promise studio quality or virality.

## Demo proof
`examples/demo/najmulmotion-demo.mp4` (8s, 720p): locked character walks in,
talks with lip-sync, blinks, waves. Rebuild: `npm run demo`.
