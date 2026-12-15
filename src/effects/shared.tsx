import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

/** NajmulMotion Studio v1.2.0 — shared tokens for the effect-preset library.
 *  Visual identity (DokhoLab-style listicle system): dark navy dotted
 *  background, vivid orange accent, bold Bengali type. */
export const NAVY = '#071633';
export const NAVY2 = '#0b2150';
export const ORANGE = '#ff7a00';
export const ORANGE2 = '#ffb347';
export const INK = '#ffffff';
export const MUTED = '#a9bde0';
export const GREEN = '#2ee66b';
export const RED = '#ff4757';
export const FONT = "'Noto Sans Bengali','Hind Siliguri',sans-serif";

const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
/** 12 -> "১২" (Bengali numerals, used by the glowing listicle badge). */
export const toBn = (n: number | string): string =>
  String(n).replace(/\d/g, (d) => BN[Number(d)]);

/** Clamped 0..1 progress between two frames, optional easing. */
export const prog = (
  frame: number,
  start: number,
  end: number,
  easing: (t: number) => number = Easing.out(Easing.cubic),
): number =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const lerp = (t: number, a: number, b: number): number => a + (b - a) * t;

/** Dark navy background with a subtle dot grid. */
export const DottedBackground: React.FC<{color?: string; dot?: string}> = ({
  color = NAVY,
  dot = 'rgba(255,255,255,0.13)',
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 700px at 50% 38%, ${NAVY2} 0%, ${color} 62%)`,
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: `radial-gradient(${dot} 2.2px, transparent 2.6px)`,
        backgroundSize: '34px 34px',
      }}
    />
  </AbsoluteFill>
);

/** Default demo scene used when an effect gets no children:
 *  a flat cartoon landscape with a locked-design character. */
export const DemoScene: React.FC<{label?: string; hue?: number}> = ({
  label = 'NajmulMotion',
  hue = 28,
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 9) * 6;
  const wave = Math.sin(frame / 5) * 24;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg,hsl(${hue + 180} 75% 62%) 0%,hsl(${hue + 160} 80% 78%) 55%,hsl(${hue + 90} 55% 45%) 56%,hsl(${hue + 90} 60% 34%) 100%)`,
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: '12%',
          top: '10%',
          width: 110,
          height: 110,
          borderRadius: '50%',
          background: '#ffd93b',
          boxShadow: '0 0 60px 18px rgba(255,217,59,.55)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '-8%',
          bottom: '16%',
          width: '70%',
          height: '34%',
          borderRadius: '50%',
          background: `hsl(${hue + 95} 55% 40%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '-12%',
          bottom: '10%',
          width: '75%',
          height: '38%',
          borderRadius: '50%',
          background: `hsl(${hue + 85} 58% 32%)`,
        }}
      />
      {/* character */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '13%',
          transform: `translate(-50%,${bob}px)`,
          width: 150,
          height: 230,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 35,
            top: 0,
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: '#f2b183',
            border: '5px solid #22223b',
          }}
        >
          <div style={{position: 'absolute', left: 18, top: 30, width: 11, height: 11, borderRadius: '50%', background: '#22223b'}} />
          <div style={{position: 'absolute', right: 18, top: 30, width: 11, height: 11, borderRadius: '50%', background: '#22223b'}} />
          <div
            style={{
              position: 'absolute',
              left: 26,
              top: 48,
              width: 28,
              height: 14,
              borderBottom: '5px solid #22223b',
              borderRadius: '50%',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: -4,
              top: -14,
              width: 88,
              height: 34,
              borderRadius: '44px 44px 8px 8px',
              background: '#22223b',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 30,
            top: 84,
            width: 90,
            height: 92,
            borderRadius: '26px 26px 14px 14px',
            background: ORANGE,
            border: '5px solid #22223b',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -34,
            top: 70,
            width: 26,
            height: 92,
            borderRadius: 14,
            background: '#f2b183',
            border: '5px solid #22223b',
            transformOrigin: '50% 8%',
            transform: `rotate(${-128 + wave}deg)`,
          }}
        />
        <div style={{position: 'absolute', left: 38, top: 176, width: 26, height: 54, borderRadius: 12, background: '#22577a', border: '5px solid #22223b'}} />
        <div style={{position: 'absolute', right: 38, top: 176, width: 26, height: 54, borderRadius: 12, background: '#22577a', border: '5px solid #22223b'}} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 26,
          top: 22,
          padding: '8px 20px',
          borderRadius: 999,
          background: 'rgba(7,22,51,.82)',
          color: '#fff',
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};

/** Rounded demo card that most effects play inside. */
export const DemoCard: React.FC<{
  children?: React.ReactNode;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({children, width = 860, height = 470, style}) => (
  <div
    style={{
      position: 'relative',
      width,
      height,
      borderRadius: 28,
      overflow: 'hidden',
      border: '4px solid rgba(255,255,255,.28)',
      boxShadow: '0 30px 70px rgba(0,0,0,.5)',
      background: NAVY2,
      ...style,
    }}
  >
    {children ?? <DemoScene />}
  </div>
);

/** Numbered glowing badge with Bengali numeral. */
export const NumberBadge: React.FC<{n: number; size?: number}> = ({n, size = 92}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = prog(frame, 0, Math.round(fps * 0.45), Easing.out(Easing.back(2.2)));
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 32% 28%, ${ORANGE2}, ${ORANGE} 62%)`,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size * 0.52,
        border: '5px solid #fff',
        boxShadow: `0 0 ${26 + pop * 30}px rgba(255,122,0,.85)`,
        transform: `scale(${0.4 + pop * 0.6}) rotate(${(1 - pop) * -18}deg)`,
        flexShrink: 0,
      }}
    >
      {toBn(n)}
    </div>
  );
};

/** Tilted title pill (Bengali title + transliteration). */
export const TitlePill: React.FC<{
  titleBn: string;
  titleEn?: string;
  tilt?: number;
}> = ({titleBn, titleEn, tilt = -2}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, 4, 22, Easing.out(Easing.back(1.6)));
  return (
    <div
      style={{
        transform: `rotate(${tilt}deg) translateY(${(1 - t) * -46}px) scale(${0.85 + t * 0.15})`,
        opacity: t,
        background: '#fff',
        borderRadius: 999,
        padding: '12px 38px 16px',
        boxShadow: '0 16px 40px rgba(0,0,0,.45)',
        fontFamily: FONT,
        textAlign: 'center',
      }}
    >
      <span style={{fontSize: 46, fontWeight: 900, color: NAVY}}>{titleBn}</span>
      {titleEn ? (
        <span style={{fontSize: 30, fontWeight: 700, color: ORANGE, marginLeft: 16}}>
          {titleEn}
        </span>
      ) : null}
    </div>
  );
};

/** One-sentence karaoke caption: words light up with an orange underline. */
export const KaraokeCaption: React.FC<{
  text: string;
  startFrame?: number;
  endFrame?: number;
  fontSize?: number;
}> = ({text, startFrame = 8, endFrame, fontSize = 40}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const end = endFrame ?? durationInFrames - 6;
  const words = text.split(/\s+/).filter(Boolean);
  const t = prog(frame, startFrame, end, (x) => x);
  const active = Math.min(words.length - 1, Math.floor(t * words.length));
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize,
        fontWeight: 800,
        color: '#fff',
        textAlign: 'center',
        lineHeight: 1.45,
        maxWidth: 1080,
        textShadow: '0 3px 14px rgba(0,0,0,.6)',
      }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            margin: '0 5px',
            paddingBottom: 3,
            color: i <= active ? '#fff' : 'rgba(255,255,255,.45)',
            borderBottom: i === active ? `6px solid ${ORANGE}` : '6px solid transparent',
            borderRadius: 3,
          }}
        >
          {w}
        </span>
      ))}
    </div>
  );
};

export type EffectProps = {
  children?: React.ReactNode;
  /** Frames the effect takes to play its main move. Default: whole segment. */
  durationInFrames?: number;
  accent?: string;
};
