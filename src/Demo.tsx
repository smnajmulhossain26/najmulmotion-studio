import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import cuesData from './mouth-cues.json';

// ---- Locked character sheet (single source of truth, never drifts) ----
export const CHARACTER = {
  name: 'Najmul',
  skin: '#f2c29b', hair: '#1c1c22', shirt: '#0e7c66', pants: '#22304a',
  shoes: '#e63946', outline: '#14213d', outlineWidth: 6,
  headR: 62, torsoW: 118, torsoH: 150, armLen: 104, legLen: 118,
};

type Cue = {start: number; end: number; value: string};
const cues = (cuesData as {mouthCues: Cue[]}).mouthCues;

// Rhubarb mouth shapes A-F (+G,H,X): width/height of the mouth ellipse.
const MOUTH: Record<string, {w: number; h: number}> = {
  A: {w: 16, h: 4}, B: {w: 30, h: 8}, C: {w: 34, h: 20},
  D: {w: 30, h: 34}, E: {w: 22, h: 26}, F: {w: 14, h: 18},
  G: {w: 26, h: 12}, H: {w: 30, h: 16}, X: {w: 24, h: 5},
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Entrance: walk in from left (0-1.2s), then idle + talk, wave at 6s.
  const walkX = interpolate(frame, [0, 36], [-260, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const walking = frame < 36;
  const step = walking ? Math.sin(frame * 0.55) : 0;
  const bob = walking ? Math.abs(Math.sin(frame * 0.55)) * -8 : Math.sin(frame * 0.08) * 3;
  const legSwing = step * 26;
  const armSwing = step * -20;
  const wave = frame > 180 ? Math.sin((frame - 180) * 0.45) * 24 : 0;
  const rightArm = frame > 180 ? 140 + wave : armSwing;
  const blink = frame % 90 > 86 ? 0.12 : 1;
  const titleIn = spring({frame: frame - 20, fps, config: {damping: 14}});
  const cue = cues.find((c) => t >= c.start && t < c.end);
  const mouth = MOUTH[cue?.value ?? 'X'];
  const C = CHARACTER;
  const cx = 430 + walkX;
  const groundY = 640;
  const hipY = groundY - C.legLen + bob;
  const shoulderY = hipY - C.torsoH;
  const headY = shoulderY - C.headR - 14;

  const limb = (x: number, y: number, len: number, angle: number, color: string, w: number) => {
    const rad = (angle * Math.PI) / 180;
    const x2 = x + Math.sin(rad) * len;
    const y2 = y + Math.cos(rad) * len;
    return (
      <g>
        <line x1={x} y1={y} x2={x2} y2={y2} stroke={C.outline} strokeWidth={w + 8} strokeLinecap="round" />
        <line x1={x} y1={y} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
        <circle cx={x2} cy={y2} r={w * 0.62} fill={C.skin} stroke={C.outline} strokeWidth={4} />
      </g>
    );
  };

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#bfe8ff 0%,#eaf7ff 62%,#9ed69a 62%,#7cc47a 100%)', fontFamily: 'sans-serif'}}>
      <Audio src={staticFile('voice.wav')} />
      {/* sun + clouds (parallax) */}
      <div style={{position: 'absolute', right: 110, top: 70, width: 110, height: 110, borderRadius: '50%', background: '#ffd94d', boxShadow: '0 0 60px #ffd94d'}} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: ((frame * (0.4 + i * 0.25) + i * 420) % 1500) - 160, top: 60 + i * 55, width: 190, height: 52, borderRadius: 40, background: 'rgba(255,255,255,.92)'}} />
      ))}
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        {/* legs (behind torso) */}
        {limb(cx - 26, hipY, C.legLen, legSwing, C.pants, 26)}
        {limb(cx + 26, hipY, C.legLen, -legSwing, C.pants, 26)}
        {/* left arm */}
        {limb(cx - C.torsoW / 2 + 8, shoulderY + 16, C.armLen, -armSwing - 8, C.shirt, 22)}
        {/* torso */}
        <rect x={cx - C.torsoW / 2} y={shoulderY} width={C.torsoW} height={C.torsoH + 16} rx={34}
          fill={C.shirt} stroke={C.outline} strokeWidth={C.outlineWidth} />
        <text x={cx} y={shoulderY + 88} textAnchor="middle" fontSize={44} fontWeight={900} fill="#fff">N</text>
        {/* right arm (waves) */}
        {limb(cx + C.torsoW / 2 - 8, shoulderY + 16, C.armLen, rightArm + 8, C.shirt, 22)}
        {/* head */}
        <circle cx={cx} cy={headY} r={C.headR} fill={C.skin} stroke={C.outline} strokeWidth={C.outlineWidth} />
        <path d={`M ${cx - C.headR} ${headY - 8} A ${C.headR} ${C.headR} 0 0 1 ${cx + C.headR} ${headY - 8} L ${cx + C.headR - 6} ${headY - 30} Q ${cx} ${headY - 78} ${cx - C.headR + 6} ${headY - 30} Z`} fill={C.hair} />
        <ellipse cx={cx - 24} cy={headY + 4} rx={7} ry={10 * blink} fill="#14213d" />
        <ellipse cx={cx + 24} cy={headY + 4} rx={7} ry={10 * blink} fill="#14213d" />
        <ellipse cx={cx} cy={headY + 34} rx={mouth.w / 2} ry={mouth.h / 2} fill="#7a2e2e" stroke={C.outline} strokeWidth={3} />
        <circle cx={cx - 42} cy={headY + 26} r={9} fill="rgba(255,120,120,.45)" />
        <circle cx={cx + 42} cy={headY + 26} r={9} fill="rgba(255,120,120,.45)" />
      </svg>
      {/* title */}
      <div style={{
        position: 'absolute', right: 70, top: 210, width: 560, textAlign: 'left',
        transform: `translateY(${(1 - titleIn) * 60}px)`, opacity: titleIn,
      }}>
        <div style={{fontSize: 76, fontWeight: 900, color: '#14213d', lineHeight: 1.05}}>
          Najmul<span style={{color: '#0e7c66'}}>Motion</span> Studio
        </div>
        <div style={{fontSize: 34, fontWeight: 700, color: '#33506e', marginTop: 14}}>
          গল্প থেকে অ্যানিমেশন — frame by frame
        </div>
        <div style={{fontSize: 24, color: '#33506e', marginTop: 10}}>
          Remotion · GSAP · Piper · Rhubarb lip-sync · ffmpeg
        </div>
      </div>
      {/* caption */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center',
        fontSize: 30, fontWeight: 800, color: '#fff',
        textShadow: '0 2px 0 #14213d, 2px 0 0 #14213d, -2px 0 0 #14213d, 0 -2px 0 #14213d',
      }}>
        {t < 5.6 ? '“Hello! I am Najmul. Welcome to NajmulMotion Studio!”' : 'Story → Scenes → Voice → Lip-sync → Animation → Video'}
      </div>
    </AbsoluteFill>
  );
};
