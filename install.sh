#!/usr/bin/env bash
# NajmulMotion Studio — one-command toolchain install (Linux/macOS)
set -euo pipefail
cd "$(dirname "$0")"
echo "== NajmulMotion Studio installer =="
command -v ffmpeg >/dev/null || { echo "Install ffmpeg first (apt/brew install ffmpeg)"; exit 1; }
command -v node >/dev/null || { echo "Install Node.js 18+ first"; exit 1; }
command -v python3 >/dev/null || { echo "Install Python 3.10+ first"; exit 1; }
ffmpeg -version | head -1; node --version; python3 --version
echo "-- Node animation libraries (Remotion, GSAP, anime.js, Lottie, Motion, Three.js)"
npm install --no-audit --no-fund
echo "-- Python voice tools (Piper TTS, faster-whisper, Auto-Editor, Pillow)"
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install piper-tts faster-whisper auto-editor pillow
echo "-- Piper voice model"
mkdir -p voices
.venv/bin/python -m piper.download_voices en_US-lessac-medium --download-dir voices || true
echo "-- Rhubarb Lip Sync (mouth cues from audio)"
mkdir -p tools
if [ ! -d tools/rhubarb ]; then
  curl -L -o tools/rhubarb.zip https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip
  python3 -c "import zipfile; zipfile.ZipFile('tools/rhubarb.zip').extractall('tools/rhubarb')"
  find tools/rhubarb -name rhubarb -type f -exec chmod +x {} \;
fi
echo "Done. Render the demo:  npm run demo"
