import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {EffectProps, FONT, GREEN, MUTED, ORANGE, prog, toBn} from './shared';

/** 8 — Growth Curve: SVG path draw-on + area fill + animated counter. */
export const GrowthCurve: React.FC<
  EffectProps & {from?: number; to?: number; unit?: string; title?: string}
> = ({from = 0, to = 144000, unit = 'টাকা', title = 'জরুরি তহবিল'}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, 8, durationInFrames - 14, Easing.inOut(Easing.cubic));
  const W = 880;
  const H = 470;
  const pts: [number, number][] = [
    [60, 400],
    [210, 372],
    [350, 330],
    [480, 262],
    [600, 196],
    [710, 128],
    [820, 62],
  ];
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${path} L820,430 L60,430 Z`;
  const value = Math.round(from + (to - from) * t);
  const dotIndex = Math.min(pts.length - 1, Math.floor(t * pts.length));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div
        style={{
          width: 980,
          background: 'rgba(10,24,58,.94)',
          border: '3px solid rgba(255,255,255,.22)',
          borderRadius: 30,
          padding: '30px 50px 26px',
          boxShadow: '0 34px 80px rgba(0,0,0,.55)',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{color: '#fff', fontSize: 42, fontWeight: 900}}>📈 {title}</span>
          <span style={{color: GREEN, fontSize: 58, fontWeight: 900}}>
            ৳{toBn(value.toLocaleString('en-IN'))}
          </span>
        </div>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {[110, 210, 310, 410].map((y) => (
            <line key={y} x1={50} x2={840} y1={y} y2={y} stroke="rgba(255,255,255,.14)" strokeWidth={2} strokeDasharray="8 10" />
          ))}
          <defs>
            <linearGradient id="nm-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GREEN} stopOpacity={0.55} />
              <stop offset="100%" stopColor={GREEN} stopOpacity={0.03} />
            </linearGradient>
            <clipPath id="nm-clip">
              <rect x={0} y={0} width={60 + t * 780} height={H} />
            </clipPath>
          </defs>
          <g clipPath="url(#nm-clip)">
            <path d={area} fill="url(#nm-area)" />
            <path d={path} fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            {pts.map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r={i === dotIndex ? 17 : 10} fill={i === dotIndex ? ORANGE : '#fff'} stroke={GREEN} strokeWidth={5} />
            ))}
          </g>
          <text x={60} y={462} fill={MUTED} fontSize={27} fontWeight={700}>মাস ১</text>
          <text x={742} y={462} fill={MUTED} fontSize={27} fontWeight={700}>২৪ মাস</text>
        </svg>
        <div style={{color: MUTED, fontSize: 30, fontWeight: 700, textAlign: 'center'}}>
          প্রতি মাসে মাত্র ৳{toBn('6,000')} — দুই বছরে {unit} জমে পাহাড়!
        </div>
      </div>
    </AbsoluteFill>
  );
};
