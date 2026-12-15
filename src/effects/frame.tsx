import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  DemoCard,
  DemoScene,
  EffectProps,
  FONT,
  GREEN,
  NAVY,
  ORANGE,
  prog,
  lerp,
} from './shared';

/** 3 — Frame Escape: the subject pops out of its frame, overshoot rotation. */
export const FrameEscape: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, durationInFrames * 0.22, durationInFrames * 0.62, Easing.out(Easing.back(2.4)));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'relative', width: 760, height: 470}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: '16px solid #f4f6ff',
            borderRadius: 14,
            background: 'linear-gradient(180deg,#bfe3ff,#eaf7ff)',
            boxShadow: '0 30px 70px rgba(0,0,0,.5)',
            overflow: 'hidden',
          }}
        >
          <div style={{position: 'absolute', left: '8%', bottom: '12%', width: '84%', height: '30%', borderRadius: '50%', background: '#7ac74f'}} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 620,
            height: 400,
            transform: `translate(-50%,${lerp(t, -50, -86)}%) scale(${lerp(t, 0.86, 1.22)}) rotate(${lerp(t, 0, -7)}deg)`,
            zIndex: 2,
            filter: `drop-shadow(0 ${lerp(t, 6, 42)}px 24px rgba(0,0,0,.45))`,
          }}
        >
          <DemoCard width={620} height={400}>{children ?? <DemoScene label="ফ্রেম থেকে বেরিয়ে!" hue={45} />}</DemoCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 9 — Studio Reveal: before/after — the environment builds itself in. */
export const StudioReveal: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const pieces = [
    {x: -330, y: -150, w: 300, h: 190, c: '#ffd93b', label: '💡 লাইট'},
    {x: 330, y: -150, w: 300, h: 190, c: '#6bcbef', label: '🖼️ ব্যাকড্রপ'},
    {x: -330, y: 165, w: 300, h: 170, c: '#ff8fab', label: '🎙️ মাইক'},
    {x: 330, y: 165, w: 300, h: 170, c: '#95d5b2', label: '🌿 সেট'},
  ];
  const labelT = prog(frame, durationInFrames * 0.68, durationInFrames * 0.85, Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{position: 'relative', width: 980, height: 560}}>
        <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', zIndex: 2}}>
          <DemoCard width={560} height={350}>{children ?? <DemoScene label="স্টুডিও" hue={160} />}</DemoCard>
        </div>
        {pieces.map((p, i) => {
          const t = prog(frame, 8 + i * 12, 34 + i * 12, Easing.out(Easing.back(1.8)));
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: p.w,
                height: p.h,
                marginLeft: -p.w / 2,
                marginTop: -p.h / 2,
                borderRadius: 24,
                background: p.c,
                border: '5px solid rgba(255,255,255,.8)',
                boxShadow: '0 24px 50px rgba(0,0,0,.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
                fontWeight: 900,
                color: NAVY,
                transform: `translate(${lerp(t, p.x * 2.1, p.x)}px,${lerp(t, p.y * 2.1, p.y)}px) rotate(${lerp(t, i % 2 ? 16 : -16, i % 2 ? 3 : -3)}deg) scale(${0.6 + t * 0.4})`,
                opacity: t,
              }}
            >
              {p.label}
            </div>
          );
        })}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -64,
            transform: `translateX(-50%) scale(${0.6 + labelT * 0.4})`,
            opacity: labelT,
            background: ORANGE,
            color: '#fff',
            fontSize: 38,
            fontWeight: 900,
            padding: '10px 36px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          আগে ফাঁকা → এখন স্টুডিও! ✨
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 11 — Paper Cutout: layered flat shapes with soft drop shadows. */
export const PaperCutout: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const layers = [
    {c: '#ffe8c2', x: -260, y: -120, r: -7, s: 330, shape: '50%'},
    {c: '#ffc2d1', x: 270, y: -130, r: 9, s: 300, shape: '38% 62% 55% 45%'},
    {c: '#b8f1cc', x: -290, y: 150, r: 6, s: 320, shape: '62% 38% 45% 55%'},
    {c: '#a2d2ff', x: 290, y: 160, r: -8, s: 310, shape: '50%'},
  ];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      {layers.map((l, i) => {
        const t = prog(frame, i * 9, 30 + i * 9, Easing.out(Easing.back(1.6)));
        const drift = Math.sin((frame + i * 22) / 20) * 9;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: l.s,
              height: l.s * 0.78,
              marginLeft: -l.s / 2,
              marginTop: -(l.s * 0.78) / 2,
              background: l.c,
              borderRadius: l.shape,
              boxShadow: '0 26px 44px rgba(0,0,0,.38)',
              transform: `translate(${lerp(t, l.x * 1.9, l.x)}px,${lerp(t, l.y * 1.9, l.y) + drift}px) rotate(${l.r}deg) scale(${0.5 + t * 0.5})`,
              opacity: t,
            }}
          />
        );
      })}
      <div style={{zIndex: 2, transform: `rotate(-1.5deg)`}}>
        <DemoCard width={640} height={400}>{children ?? <DemoScene label="কাগজ কাটা আর্ট" hue={95} />}</DemoCard>
      </div>
    </AbsoluteFill>
  );
};

/** 13 — Magazine Cover: editorial cover template with masthead + cover lines. */
export const MagazineCover: React.FC<
  EffectProps & {masthead?: string; coverLines?: string[]}
> = ({
  children,
  masthead = 'নাজমুল',
  coverLines = ['১৯টা ইফেক্ট!', 'গল্পে অ্যানিমেশন', 'টাকার হিসাব'],
}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, 0, 34, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT, perspective: 1200}}>
      <div
        style={{
          width: 470,
          height: 620,
          background: '#fff',
          borderRadius: 10,
          overflow: 'hidden',
          boxShadow: '0 44px 90px rgba(0,0,0,.6)',
          position: 'relative',
          transform: `rotateY(${lerp(t, -38, -7)}deg) rotateZ(${lerp(t, -4, -1.5)}deg) scale(${0.86 + t * 0.14})`,
        }}
      >
        <div style={{position: 'absolute', inset: 0}}>
          {children ?? <DemoScene label="" hue={330} />}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 96,
            fontWeight: 900,
            color: '#fff',
            textShadow: '0 6px 0 rgba(0,0,0,.35)',
            letterSpacing: 2,
            lineHeight: 1.15,
          }}
        >
          {masthead}
        </div>
        <div style={{position: 'absolute', top: 118, left: 0, right: 0, textAlign: 'center', color: '#fff', fontSize: 26, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,.6)'}}>
          ডিসেম্বর সংখ্যা · অ্যানিমেশন স্পেশাল
        </div>
        <div style={{position: 'absolute', left: 26, bottom: 30, display: 'flex', flexDirection: 'column', gap: 12}}>
          {coverLines.map((line, i) => {
            const lt = prog(frame, 22 + i * 12, 42 + i * 12, Easing.out(Easing.back(2)));
            return (
              <div
                key={i}
                style={{
                  background: i === 0 ? ORANGE : 'rgba(7,22,51,.88)',
                  color: '#fff',
                  fontSize: 34,
                  fontWeight: 900,
                  padding: '8px 22px',
                  borderRadius: 12,
                  transform: `translateX(${(1 - lt) * -220}px) rotate(-2deg)`,
                  opacity: lt,
                  alignSelf: 'flex-start',
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
        <div
          style={{
            position: 'absolute',
            right: 22,
            bottom: 26,
            background: '#fff',
            padding: '8px 10px',
            borderRadius: 6,
            fontFamily: 'monospace',
            fontSize: 30,
            letterSpacing: 3,
            color: '#111',
          }}
        >
          |||▌||▌|||
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 16 — Green Screen: chroma backdrop swaps to a new background. */
export const GreenScreen: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const swap = prog(frame, durationInFrames * 0.45, durationInFrames * 0.62);
  const scan = prog(frame, durationInFrames * 0.3, durationInFrames * 0.62, (x) => x);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{position: 'relative', width: 900, height: 520, borderRadius: 26, overflow: 'hidden', border: '4px solid rgba(255,255,255,.3)', boxShadow: '0 32px 76px rgba(0,0,0,.55)'}}>
        <div style={{position: 'absolute', inset: 0, background: '#00c853'}} />
        <div style={{position: 'absolute', inset: 0, opacity: swap}}>
          {children ?? <DemoScene label="নতুন ব্যাকগ্রাউন্ড!" hue={200} />}
        </div>
        {/* subject silhouette stays constant */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 0,
            transform: 'translateX(-50%)',
            width: 300,
            height: 400,
          }}
        >
          <div style={{position: 'absolute', left: 95, top: 0, width: 110, height: 110, borderRadius: '50%', background: '#f2b183', border: '6px solid #22223b'}} />
          <div style={{position: 'absolute', left: 55, top: 118, width: 190, height: 282, borderRadius: '60px 60px 0 0', background: ORANGE, border: '6px solid #22223b'}} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${scan * 100}%`,
            height: 6,
            background: '#fff',
            boxShadow: '0 0 26px 8px rgba(255,255,255,.8)',
            opacity: scan > 0 && scan < 1 ? 1 : 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 20,
            background: 'rgba(7,22,51,.85)',
            color: '#fff',
            fontSize: 30,
            fontWeight: 800,
            padding: '8px 22px',
            borderRadius: 999,
          }}
        >
          {swap < 0.5 ? '🟩 গ্রিন স্ক্রিন' : '✨ ব্যাকগ্রাউন্ড বদলে গেল!'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 17 — Frame Break: subject bursts out of a cracked frame, shards fly. */
export const FrameBreak: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const burst = prog(frame, durationInFrames * 0.38, durationInFrames * 0.6, Easing.out(Easing.exp));
  const shards = Array.from({length: 14}, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return {a, d: 190 + (i % 4) * 70, s: 26 + (i % 3) * 20, r: i * 47};
  });
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'relative', width: 780, height: 500}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: '18px solid #dfe7ff',
            borderRadius: 12,
            background: '#101f47',
            boxShadow: '0 30px 70px rgba(0,0,0,.5)',
            transform: `rotate(${burst * -2.5}deg)`,
          }}
        >
          {/* crack lines */}
          <svg width="100%" height="100%" viewBox="0 0 780 500" style={{opacity: burst}}>
            {shards.slice(0, 8).map((s, i) => (
              <line
                key={i}
                x1={390}
                y1={250}
                x2={390 + Math.cos(s.a) * 420}
                y2={250 + Math.sin(s.a) * 300}
                stroke="rgba(255,255,255,.85)"
                strokeWidth={3}
              />
            ))}
          </svg>
        </div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 640,
            height: 400,
            transform: `translate(-50%,-50%) scale(${lerp(burst, 0.8, 1.24)}) rotate(${lerp(burst, 0, 4)}deg)`,
            zIndex: 2,
            filter: `drop-shadow(0 ${lerp(burst, 4, 40)}px 22px rgba(0,0,0,.5))`,
          }}
        >
          <DemoCard width={640} height={400}>{children ?? <DemoScene label="ফ্রেম ভেঙে বেরিয়ে!" hue={0} />}</DemoCard>
        </div>
        {shards.map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: s.s,
              height: s.s * 0.7,
              background: i % 2 ? '#dfe7ff' : ORANGE,
              clipPath: 'polygon(50% 0,100% 100%,0 82%)',
              transform: `translate(${Math.cos(s.a) * s.d * burst}px,${Math.sin(s.a) * s.d * 0.72 * burst + burst * burst * 90}px) rotate(${s.r + burst * 260}deg)`,
              opacity: burst,
              zIndex: 3,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: -54,
            background: GREEN,
            color: NAVY,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 34,
            padding: '8px 26px',
            borderRadius: 999,
            transform: `rotate(8deg) scale(${burst})`,
            opacity: burst,
            zIndex: 4,
          }}
        >
          ধামাকা! 💥
        </div>
      </div>
    </AbsoluteFill>
  );
};
