#!/usr/bin/env bash
# NajmulMotion Studio v1.1.0 — one-command toolchain install (Linux/macOS)
# Core pipeline runs on CPU; no GPU required.
set -euo pipefail
cd "$(dirname "$0")"
echo "== NajmulMotion Studio v1.1.0 installer =="
command -v ffmpeg >/dev/null || { echo "Install ffmpeg first (apt/brew install ffmpeg)"; exit 1; }
command -v node >/dev/null || { echo "Install Node.js 18+ first"; exit 1; }
command -v python3 >/dev/null || { echo "Install Python 3.10+ first"; exit 1; }
ffmpeg -version | head -1; node --version; python3 --version
echo "-- Node animation libraries"
echo "   Remotion, GSAP, anime.js, Lottie, Motion, PixiJS, Rive,"
echo "   Three.js + React Three Fiber + drei, Babylon.js"
npm install --no-audit --no-fund
echo "-- Python voice/media tools"
echo "   Piper TTS, faster-whisper, Auto-Editor, Pillow, rembg (CPU cutouts)"
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install piper-tts faster-whisper auto-editor pillow "rembg[cpu,cli]"
echo "-- Piper voice models (English + Bangla)"
mkdir -p voices
.venv/bin/python -m piper.download_voices en_US-lessac-medium --download-dir voices || true
.venv/bin/python -m piper.download_voices bn_BD-google-medium --download-dir voices || true
echo "-- Rhubarb Lip Sync (mouth cues from audio)"
mkdir -p tools
if [ ! -d tools/rhubarb ]; then
  curl -L -o tools/rhubarb.zip https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip
  python3 -c "import zipfile; zipfile.ZipFile('tools/rhubarb.zip').extractall('tools/rhubarb')"
  find tools/rhubarb -name rhubarb -type f -exec chmod +x {} \;
fi
echo "Done. Render the demo:  npm run demo"
echo "Animation types guide:  docs/ANIMATION-TYPES.md"
echo "Optional GUI/GPU tools (Synfig, OpenToonz, Krita, Blender, ComfyUI)"
echo "are documented in docs/TOOLS.md — install only what you need."
