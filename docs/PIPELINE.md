# NajmulMotion Pipeline — Story to Finished Animation

## 1. Story → scenes
- Hook in the first 3 seconds. One scene = one story beat (5–15s).
- Write `scenes.json`: id, duration target, background, characters present,
  dialogue/narration lines, camera (static/pan/zoom), caption text.
- Dialogue on screen must match the spoken line word for word.

## 2. Character sheets (locked design)
- One `CHARACTER` object per character: skin, hair, outfit colors, outline,
  proportions (head radius, torso, arm/leg length). See CHARACTER-CONSISTENCY.md.
- Expressions = locked variants (eyes/mouth/brows), never freehand redraws.

## 3. Voiceover
- One narrator voice for the whole video unless characters speak.
- Piper (offline): `echo "line" | .venv/bin/python -m piper -m voices/en_US-lessac-medium.onnx -f scene01.wav`
- Bangla/other languages: use a quality AI voice or recording; keep loudness
  normalized (ffmpeg loudnorm -16 LUFS).

## 4. Lip-sync
- `tools/rhubarb/.../rhubarb -r phonetic -f json -o mouth-cues.json scene01.wav`
- 9 mouth shapes (A–F, G, H, X) swapped per frame from cues.

## 5. Animation (Remotion + GSAP/CSS)
- Every motion is a deterministic function of `useCurrentFrame()`.
- Joints: shoulder/hip angles via interpolate/spring/sine cycles.
- GSAP/anime.js/Motion for title cards, lower-thirds, motion text;
  Lottie for pre-made effects; Three.js for 3D inserts.
- Captions word-by-word from faster-whisper timestamps.

## 6. Render + encode
- `npx remotion render src/index.ts <Composition> out.mp4 --codec=h264 --crf=18`
- ffmpeg masters: 1080p upload version + 720p + small download version.
- Auto-Editor to tighten silences if pacing drags.

## 7. Verify before delivery
- ffprobe duration/resolution/audio; extract frames (start/middle/end of each
  scene); check character consistency, mouth sync, caption spelling/conjuncts.
- Deliver ONE whole video file the viewer can watch end to end.
