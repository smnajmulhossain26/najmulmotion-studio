import {execSync} from 'node:child_process';
const run = (c) => { try { return execSync(c, {encoding: 'utf8'}).split('\n')[0]; } catch { return 'MISSING'; } };
console.log('ffmpeg:', run('ffmpeg -version'));
console.log('node:', process.version);
for (const p of ['remotion','gsap','animejs','lottie-web','motion','react']) {
  try { console.log(p + ':', require(p + '/package.json').version); } catch { console.log(p + ': MISSING'); }
}
console.log('piper:', run('.venv/bin/python -m piper --help >/dev/null 2>&1 && echo ok'));
console.log('auto-editor:', run('.venv/bin/auto-editor --version'));
