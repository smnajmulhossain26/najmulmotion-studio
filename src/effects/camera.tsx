import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {DemoCard, DemoScene, EffectProps, GREEN, NAVY, ORANGE, RED, prog, lerp} from './shared';

/** 1 — Orbit Effect: fake-3D camera orbit. The subject travels an ellipse
 *  path while background/foreground layers parallax at different rates. */
export const OrbitEffect: React.FC<EffectProps & {radiusX?: number; radiusY?: number}> = ({
  children,
  radiusX = 150,
  radiusY = 42,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, 0, durationInFrames, Easing.inOut(Easing.quad));
  const angle = lerp(t, -Math.PI * 0.85, Math.PI * 0.85);
  const x = Math.sin(angle) * radiusX;
  const y = Math.cos(angle) * radiusY - radiusY;
  const depth = (Math.cos(angle) + 1) / 2; // 0 back, 1 front
  const scale = lerp(depth, 0.82, 1.12);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', perspective: 1100}}>
      <div style={{position: 'absolute', width: 980, height: 540, transform: `translateX(${-x * 0.35}px) scale(1.06)`, opacity: 0.55, filter: 'blur(2px)'}}>
        <DemoCard width={980} height={540}><DemoScene label="পেছনের স্তর" hue={210} /></DemoCard>
      </div>
      <div
        style={{
          transform: `translate(${x}px,${y}px) scale(${scale}) rotateY(${Math.sin(angle) * -16}deg)`,
          zIndex: depth > 0.5 ? 3 : 1,
        }}
      >
        <DemoCard width={640} height={400}>{children ?? <DemoScene label="অরবিট" />}</DemoCard>
      </div>
      {/* ellipse guide */}
      <svg width={980} height={300} style={{position: 'absolute', bottom: 40, opacity: 0.5}}>
        <ellipse cx={490} cy={150} rx={radiusX * 2.4} ry={radiusY * 2.4} fill="none" stroke={ORANGE} strokeWidth={4} strokeDasharray="12 12" />
      </svg>
    </AbsoluteFill>
  );
};

/** 4 — Snap Zoom: a grid of cards, then a hard punch-in on one detail. */
export const SnapZoom: React.FC<EffectProps & {focusIndex?: number; labels?: string[]}> = ({
  focusIndex = 4,
  labels = ['গল্প', 'চরিত্র', 'ভয়েস', 'মোশন', 'জুম!', 'রঙ', 'সিন', 'শব্দ', 'শেষ'],
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const punch = prog(frame, durationInFrames * 0.42, durationInFrames * 0.58, Easing.out(Easing.exp));
  const col = focusIndex % 3;
  const row = Math.floor(focusIndex / 3);
  const scale = lerp(punch, 1, 3.05);
  const tx = lerp(punch, 0, (1 - col) * 300);
  const ty = lerp(punch, 0, (1 - row) * 168);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,300px)',
          gap: 18,
          transform: `translate(${tx}px,${ty}px) scale(${scale})`,
        }}
      >
        {labels.slice(0, 9).map((l, i) => (
          <div key={i} style={{opacity: i === focusIndex ? 1 : 1 - punch * 0.75}}>
            <DemoCard width={300} height={168}>
              <DemoScene label={l} hue={i * 36} />
            </DemoCard>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** 7 — Zoom Portal: zoom through a framed picture into the scene inside it. */
export const ZoomPortal: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, durationInFrames * 0.15, durationInFrames * 0.85, Easing.inOut(Easing.cubic));
  const scale = lerp(t, 0.52, 2.6);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale})`}}>
        <div style={{padding: 26, background: 'linear-gradient(135deg,#8a5a2b,#5d3a17)', borderRadius: 18, boxShadow: '0 34px 80px rgba(0,0,0,.55)'}}>
          <DemoCard width={760} height={450}>{children ?? <DemoScene label="পোর্টালের ভেতরে" hue={150} />}</DemoCard>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: `inset 0 0 ${lerp(t, 160, 0)}px rgba(0,0,0,.75)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

/** 12 — Dolly Zoom (Vertigo): subject counter-scales against background. */
export const DollyZoom: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, 0, durationInFrames, Easing.inOut(Easing.quad));
  const bgScale = lerp(t, 1.55, 1.0);
  const fgScale = lerp(t, 0.72, 1.28);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div style={{position: 'absolute', transform: `scale(${bgScale})`, filter: `blur(${lerp(t, 0, 3)}px)`}}>
        <DemoCard width={1080} height={620}><DemoScene label="" hue={230} /></DemoCard>
      </div>
      <div style={{transform: `scale(${fgScale})`, zIndex: 2}}>
        <DemoCard width={520} height={340}>{children ?? <DemoScene label="ডলি জুম" hue={10} />}</DemoCard>
      </div>
    </AbsoluteFill>
  );
};

/** 15 — Zoom Through Cut: match-zoom into an object, cut, zoom out of the
 *  same shape in the next scene. */
export const ZoomThroughCut: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const half = durationInFrames / 2;
  const inT = prog(frame, 0, half, Easing.in(Easing.cubic));
  const outT = prog(frame, half, durationInFrames, Easing.out(Easing.cubic));
  const first = frame < half;
  const scale = first ? lerp(inT, 1, 4.6) : lerp(outT, 4.6, 1);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale})`, transformOrigin: '50% 42%'}}>
        <DemoCard width={860} height={500}>
          {first ? <DemoScene label="জুম ইন…" hue={20} /> : children ?? <DemoScene label="…নতুন সিন!" hue={190} />}
        </DemoCard>
      </div>
      <div
        style={{
          position: 'absolute',
          width: 190,
          height: 190,
          borderRadius: '50%',
          border: `10px solid ${ORANGE}`,
          opacity: first ? inT : 1 - outT,
          transform: `scale(${first ? lerp(inT, 1.6, 0.4) : lerp(outT, 0.4, 1.6)})`,
        }}
      />
    </AbsoluteFill>
  );
};

/** 18 — Digital Zoom: animated crop with camera focus brackets + REC UI. */
export const DigitalZoom: React.FC<EffectProps & {zoomTo?: number}> = ({children, zoomTo = 2.4}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const t = prog(frame, durationInFrames * 0.12, durationInFrames * 0.8, Easing.inOut(Easing.cubic));
  const scale = lerp(t, 1, zoomTo);
  const blink = Math.floor(frame / (fps / 2)) % 2 === 0;
  const bracket = (pos: React.CSSProperties, rot: number): React.CSSProperties => ({
    position: 'absolute',
    width: 74,
    height: 74,
    borderTop: `8px solid ${GREEN}`,
    borderLeft: `8px solid ${GREEN}`,
    transform: `rotate(${rot}deg)`,
    ...pos,
  });
  const inset = lerp(t, 90, 26);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale}) translate(${lerp(t, 0, -60)}px,${lerp(t, 0, 34)}px)`}}>
        <DemoCard width={920} height={530}>{children ?? <DemoScene label="ডিজিটাল জুম" hue={265} />}</DemoCard>
      </div>
      <div style={bracket({left: inset, top: inset}, 0)} />
      <div style={bracket({right: inset, top: inset}, 90)} />
      <div style={bracket({right: inset, bottom: inset}, 180)} />
      <div style={bracket({left: inset, bottom: inset}, 270)} />
      <div style={{position: 'absolute', left: 44, top: 34, display: 'flex', alignItems: 'center', gap: 12, color: '#fff', fontFamily: 'monospace', fontSize: 34, fontWeight: 700}}>
        <span style={{width: 24, height: 24, borderRadius: '50%', background: RED, opacity: blink ? 1 : 0.25}} />
        REC {scale.toFixed(1)}x
      </div>
      <div style={{position: 'absolute', right: 44, bottom: 34, color: GREEN, fontFamily: 'monospace', fontSize: 30}}>
        AF ▣ {interpolate(t, [0, 1], [24, 135]).toFixed(0)}mm
      </div>
      <div style={{position: 'absolute', inset: 0, background: NAVY, opacity: 0, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
