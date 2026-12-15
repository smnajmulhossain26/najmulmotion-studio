# Toolchain (verified versions)

| Tool | Version | Role |
|---|---|---|
| Node.js | 24.22.1 | runtime |
| Remotion | 4.0.550 | frame-by-frame React video rendering |
| GSAP | 3.15.1 | motion timelines/easing |
| anime.js | 4.5.0 | JS animation |
| Motion | 11.18.2 | React animation library |
| Lottie (lottie-web) | 5.13.0 | After Effects JSON animation |
| Three.js | 0.170.0 | 3D scenes |
| React | 18.3.1 | components |
| ffmpeg | 8.1.2 | encode/mux/loudnorm |
| Piper TTS | 1.9.1 | offline voiceover |
| faster-whisper | 1.2.1 | word timestamps/subtitles |
| Auto-Editor | 31.12.0 | silence cuts/pacing |
| Pillow | 13.0.0 | image processing |
| Rhubarb Lip Sync | 1.14.0 | mouth cues |

External optional: artemnovitckii/claude-animation-skills (MIT) — 16 reel
styles (Kurzgesagt, stick-figure, low-poly, Minecraft, PS2, Sims, Roblox,
Vox, Dan Koe, graph, map-route…). Clone and review it separately; it is not
vendored here. Not installed: Blender/Manim/SadTalker/Wav2Lip — heavy GPU/
system dependencies, unnecessary for the 2D rig pipeline; Rhubarb + locked
mouth shapes cover lip-sync deterministically on CPU.
