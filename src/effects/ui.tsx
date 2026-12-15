import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  DemoCard,
  DemoScene,
  EffectProps,
  FONT,
  GREEN,
  MUTED,
  NAVY,
  ORANGE,
  prog,
  lerp,
  toBn,
} from './shared';

/** 2 — Chat Takeover: a small chat window grows until it owns the screen. */
export const ChatTakeover: React.FC<
  EffectProps & {messages?: {from: 'me' | 'them'; text: string}[]}
> = ({
  messages = [
    {from: 'them', text: 'ভাই, ভিডিওটা বানাইছো? 😮'},
    {from: 'me', text: 'হ্যাঁ! NajmulMotion দিয়ে 🎬'},
    {from: 'them', text: 'ওয়াও! এত সুন্দর হলো কীভাবে?!'},
    {from: 'me', text: '১৯টা ইফেক্ট প্রিসেট আছে 🔥'},
  ],
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const grow = prog(frame, durationInFrames * 0.1, durationInFrames * 0.62, Easing.out(Easing.cubic));
  const w = lerp(grow, 430, 1060);
  const h = lerp(grow, 300, 600);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          width: w,
          height: h,
          borderRadius: lerp(grow, 30, 18),
          background: '#0e1e42',
          border: '3px solid rgba(255,255,255,.25)',
          boxShadow: '0 34px 80px rgba(0,0,0,.55)',
          overflow: 'hidden',
          fontFamily: FONT,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{background: '#13295c', padding: '16px 26px', color: '#fff', fontSize: 32, fontWeight: 800, display: 'flex', gap: 14, alignItems: 'center'}}>
          <span style={{width: 46, height: 46, borderRadius: '50%', background: ORANGE, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>ন</span>
          নাজমুল <span style={{color: GREEN, fontSize: 24}}>● অনলাইন</span>
        </div>
        <div style={{flex: 1, padding: 26, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'flex-end'}}>
          {messages.map((m, i) => {
            const t = prog(frame, 10 + i * 11, 24 + i * 11, Easing.out(Easing.back(1.8)));
            return (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                  background: m.from === 'me' ? ORANGE : '#22386e',
                  color: '#fff',
                  fontSize: lerp(grow, 25, 36),
                  fontWeight: 700,
                  padding: '13px 24px',
                  borderRadius: 26,
                  maxWidth: '78%',
                  opacity: t,
                  transform: `translateY(${(1 - t) * 34}px) scale(${0.8 + t * 0.2})`,
                }}
              >
                {m.text}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 5 — Checklist Pop: tasks stagger in, checks draw themselves on. */
export const ChecklistPop: React.FC<EffectProps & {tasks?: string[]; title?: string}> = ({
  tasks = ['গল্প লেখা', 'চরিত্র বানানো', 'ভয়েস দেওয়া', 'অ্যানিমেশন', 'রেন্ডার শেষ!'],
  title = 'আজকের কাজ',
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div
        style={{
          width: 720,
          background: '#fff',
          borderRadius: 30,
          padding: '34px 44px 40px',
          boxShadow: '0 34px 80px rgba(0,0,0,.5)',
          transform: `rotate(-1.2deg)`,
        }}
      >
        <div style={{fontSize: 44, fontWeight: 900, color: NAVY, marginBottom: 22}}>
          📋 {title}
        </div>
        {tasks.map((task, i) => {
          const inT = prog(frame, 6 + i * 10, 20 + i * 10, Easing.out(Easing.back(2)));
          const checkT = prog(frame, 16 + i * 10, 30 + i * 10);
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '13px 0',
                borderBottom: i < tasks.length - 1 ? '3px dashed #d7e0f2' : 'none',
                opacity: inT,
                transform: `translateX(${(1 - inT) * -70}px)`,
              }}
            >
              <svg width={52} height={52} viewBox="0 0 52 52">
                <rect x={4} y={4} width={44} height={44} rx={12} fill={checkT > 0.5 ? GREEN : '#eef2fb'} stroke={checkT > 0.5 ? GREEN : '#b9c8e8'} strokeWidth={4} />
                <path
                  d="M14 27 L23 36 L39 16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={40}
                  strokeDashoffset={40 * (1 - checkT)}
                />
              </svg>
              <span
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  color: NAVY,
                  textDecoration: checkT > 0.6 ? 'line-through' : 'none',
                  textDecorationColor: ORANGE,
                  textDecorationThickness: 5,
                }}
              >
                {task}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** 6 — Headline Stack: solid / highlight / outline kinetic type layers. */
export const HeadlineStack: React.FC<EffectProps & {lines?: string[]}> = ({
  lines = ['বেতন শেষ?', 'অভ্যাস বদলাও', 'সঞ্চয় শুরু!'],
}) => {
  const frame = useCurrentFrame();
  const styles: React.CSSProperties[] = [
    {color: '#fff'},
    {background: ORANGE, color: NAVY, padding: '2px 34px', borderRadius: 18},
    {color: 'transparent', WebkitTextStroke: `4px ${ORANGE}`},
  ];
  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        gap: 6,
      }}
    >
      {lines.map((line, i) => {
        const t = prog(frame, 4 + i * 12, 22 + i * 12, Easing.out(Easing.back(1.7)));
        return (
          <div
            key={i}
            style={{
              fontSize: 104,
              fontWeight: 900,
              lineHeight: 1.22,
              letterSpacing: 1,
              transform: `translateX(${(1 - t) * (i % 2 ? 260 : -260)}px) rotate(${(1 - t) * (i % 2 ? 5 : -5)}deg) scale(${0.7 + t * 0.3})`,
              opacity: t,
              ...styles[i % styles.length],
            }}
          >
            {line}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** 10 — B-roll Overlay: main scene + picture-in-picture + timeline tracks. */
export const BrollOverlay: React.FC<EffectProps> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = prog(frame, 6, 30, Easing.out(Easing.back(1.5)));
  const playhead = prog(frame, 0, durationInFrames, (x) => x);
  const tracks = [
    {label: 'V2 বি-রোল', color: ORANGE, w: 62, x: 18},
    {label: 'V1 মূল সিন', color: '#3d7bff', w: 96, x: 0},
    {label: 'A1 ভয়েস', color: GREEN, w: 96, x: 0},
  ];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{position: 'relative'}}>
        <DemoCard width={940} height={500}>{children ?? <DemoScene label="মূল সিন" hue={200} />}</DemoCard>
        <div
          style={{
            position: 'absolute',
            right: -46,
            top: -40,
            transform: `scale(${0.5 + t * 0.5}) rotate(${(1 - t) * 9}deg)`,
            opacity: t,
            zIndex: 3,
          }}
        >
          <DemoCard width={380} height={228}>
            <DemoScene label="বি-রোল" hue={320} />
          </DemoCard>
        </div>
        <div style={{marginTop: 26, background: 'rgba(10,24,58,.92)', borderRadius: 18, padding: '16px 20px', position: 'relative'}}>
          {tracks.map((tr, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, margin: '7px 0'}}>
              <span style={{color: MUTED, fontSize: 22, fontWeight: 700, width: 128}}>{tr.label}</span>
              <div style={{flex: 1, height: 30, background: 'rgba(255,255,255,.09)', borderRadius: 8, position: 'relative'}}>
                <div
                  style={{
                    position: 'absolute',
                    left: `${tr.x}%`,
                    width: `${tr.w}%`,
                    height: '100%',
                    borderRadius: 8,
                    background: tr.color,
                    opacity: 0.92,
                  }}
                />
              </div>
            </div>
          ))}
          <div
            style={{
              position: 'absolute',
              top: 8,
              bottom: 8,
              left: `calc(162px + (100% - 182px) * ${playhead})`,
              width: 5,
              background: '#fff',
              borderRadius: 3,
              boxShadow: '0 0 14px #fff',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 14 — Liquid Glass: glassmorphism panel with backdrop blur over a scene. */
export const LiquidGlass: React.FC<EffectProps & {title?: string; body?: string}> = ({
  children,
  title = 'লিকুইড গ্লাস',
  body = 'ঝাপসা কাচের ওপর ভাসমান তথ্য — আধুনিক, পরিষ্কার, প্রিমিয়াম।',
}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, 8, 36, Easing.out(Easing.cubic));
  const float = Math.sin(frame / 16) * 8;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{position: 'absolute', transform: 'scale(1.12)', filter: 'saturate(1.25)'}}>
        <DemoCard width={1040} height={600}>{children ?? <DemoScene label="" hue={285} />}</DemoCard>
      </div>
      <div
        style={{
          width: 640,
          padding: '40px 48px',
          borderRadius: 36,
          background: 'rgba(255,255,255,0.16)',
          backdropFilter: 'blur(22px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(22px) saturate(1.5)',
          border: '2px solid rgba(255,255,255,.55)',
          boxShadow: '0 30px 70px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.7)',
          color: '#fff',
          transform: `translateY(${(1 - t) * 90 + float}px) scale(${0.9 + t * 0.1})`,
          opacity: t,
        }}
      >
        <div style={{fontSize: 54, fontWeight: 900}}>{title}</div>
        <div style={{fontSize: 32, fontWeight: 600, marginTop: 12, lineHeight: 1.5}}>{body}</div>
        <div
          style={{
            marginTop: 26,
            display: 'inline-block',
            background: ORANGE,
            color: '#fff',
            fontSize: 30,
            fontWeight: 800,
            padding: '12px 34px',
            borderRadius: 999,
          }}
        >
          শুরু করো →
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 19 — Phone Mockup: device frame with auto-scrolling UI inside. */
export const PhoneMockup: React.FC<EffectProps & {items?: string[]}> = ({
  items = ['🎬 নতুন ভিডিও', '🔥 ট্রেন্ডিং গল্প', '💰 টাকার হিসাব', '🎨 অ্যানিমেশন টিপস', '📈 গ্রোথ হ্যাক', '❤️ ফলো করো'],
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const enter = prog(frame, 0, 26, Easing.out(Easing.back(1.4)));
  const scroll = prog(frame, 20, durationInFrames - 8, Easing.inOut(Easing.quad));
  const tilt = Math.sin(frame / 22) * 3;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT, perspective: 1200}}>
      <div
        style={{
          width: 350,
          height: 640,
          borderRadius: 52,
          background: '#101828',
          padding: 14,
          boxShadow: '0 40px 90px rgba(0,0,0,.6)',
          transform: `translateY(${(1 - enter) * 160}px) rotateY(${tilt - 8}deg) rotateZ(-2deg)`,
          opacity: enter,
        }}
      >
        <div style={{width: '100%', height: '100%', borderRadius: 40, overflow: 'hidden', background: '#0b2150', position: 'relative'}}>
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 120,
              height: 26,
              borderRadius: 14,
              background: '#101828',
              zIndex: 3,
            }}
          />
          <div style={{padding: '58px 22px 0', transform: `translateY(${-scroll * 430}px)`}}>
            <div style={{color: '#fff', fontSize: 34, fontWeight: 900, marginBottom: 18}}>
              নাজমুলের ফিড
            </div>
            {items.map((it, i) => (
              <div
                key={i}
                style={{
                  background: i === 1 ? ORANGE : 'rgba(255,255,255,.12)',
                  borderRadius: 22,
                  padding: '20px 22px',
                  marginBottom: 16,
                  color: '#fff',
                }}
              >
                <div style={{fontSize: 29, fontWeight: 800}}>{it}</div>
                <div style={{fontSize: 23, opacity: 0.85, marginTop: 6}}>
                  {toBn((i + 2) * 13)} হাজার ভিউ · {toBn(i + 1)} ঘণ্টা আগে
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
