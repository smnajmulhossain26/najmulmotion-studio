import React from 'react';
import {AbsoluteFill, Easing, Sequence, useCurrentFrame} from 'remotion';
import {
  DottedBackground,
  FONT,
  KaraokeCaption,
  NAVY,
  NumberBadge,
  ORANGE,
  TitlePill,
  prog,
  toBn,
} from './shared';

export type ListicleItem = {
  /** Bengali title shown in the tilted pill, e.g. "অরবিট ইফেক্ট". */
  titleBn: string;
  /** English name / transliteration, e.g. "Orbit Effect". */
  titleEn?: string;
  /** One-sentence karaoke caption (word-by-word orange underline). */
  caption: string;
  /** Central demo card content (usually one of the 19 effect presets). */
  demo?: React.ReactNode;
};

export type ListicleTemplateProps = {
  hookTitle: string;
  hookSubtitle?: string;
  items: ListicleItem[];
  benefits?: string[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  framesPerItem?: number;
  hookFrames?: number;
  benefitFrames?: number;
  ctaFrames?: number;
};

/** Total frames a ListicleTemplate needs — use as durationInFrames. */
export const listicleDuration = (p: ListicleTemplateProps): number =>
  (p.hookFrames ?? 60) +
  p.items.length * (p.framesPerItem ?? 90) +
  (p.benefits?.length ? p.benefitFrames ?? 75 : 0) +
  (p.ctaFrames ?? 60);

/** Hook: numbered tile grid that pops in one tile at a time. */
const HookGrid: React.FC<{count: number; title: string; subtitle?: string}> = ({
  count,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const titleT = prog(frame, 0, 20, Easing.out(Easing.back(1.8)));
  const cols = Math.ceil(Math.sqrt(count * 1.6));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT, padding: 50}}>
      <div
        style={{
          fontSize: 76,
          fontWeight: 900,
          color: '#fff',
          textAlign: 'center',
          lineHeight: 1.25,
          transform: `scale(${0.7 + titleT * 0.3})`,
          opacity: titleT,
          textShadow: '0 8px 30px rgba(0,0,0,.55)',
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div style={{fontSize: 38, fontWeight: 700, color: ORANGE, marginTop: 10}}>{subtitle}</div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols},92px)`,
          gap: 16,
          marginTop: 42,
        }}
      >
        {Array.from({length: count}, (_, i) => {
          const t = prog(frame, 6 + i * 2, 22 + i * 2, Easing.out(Easing.back(2.4)));
          return (
            <div
              key={i}
              style={{
                width: 92,
                height: 92,
                borderRadius: 24,
                background: i % 5 === 4 ? ORANGE : 'rgba(255,255,255,.13)',
                border: '3px solid rgba(255,255,255,.35)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 44,
                fontWeight: 900,
                transform: `scale(${t}) rotate(${(1 - t) * -14}deg)`,
                opacity: t,
                boxShadow: i % 5 === 4 ? '0 0 30px rgba(255,122,0,.8)' : 'none',
              }}
            >
              {toBn(i + 1)}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** One listicle item: glowing badge + tilted pill + demo card + karaoke. */
const ListicleItemScene: React.FC<{item: ListicleItem; index: number; frames: number}> = ({
  item,
  index,
  frames,
}) => {
  const frame = useCurrentFrame();
  const cardT = prog(frame, 6, 28, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{alignItems: 'center', fontFamily: FONT, padding: '34px 50px 30px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, zIndex: 3}}>
        <NumberBadge n={index + 1} />
        <TitlePill titleBn={item.titleBn} titleEn={item.titleEn} tilt={index % 2 ? 2 : -2} />
      </div>
      <div
        style={{
          flex: 1,
          width: '100%',
          position: 'relative',
          opacity: cardT,
          transform: `translateY(${(1 - cardT) * 60}px) scale(${0.94 + cardT * 0.06})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Effects are authored ~640px tall; scale to fit header+caption. */}
        <div style={{width: 922, height: 462, flexShrink: 0, position: 'relative'}}>
          <div style={{width: 1280, height: 640, position: 'absolute', left: 0, top: 0, transform: 'scale(0.72)', transformOrigin: 'top left'}}>
            {item.demo}
          </div>
        </div>
      </div>
      <KaraokeCaption text={item.caption} startFrame={14} endFrame={frames - 8} fontSize={38} />
    </AbsoluteFill>
  );
};

/** Benefit cards row. */
const BenefitCards: React.FC<{benefits: string[]}> = ({benefits}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FONT, padding: 60}}>
      <div style={{fontSize: 64, fontWeight: 900, color: '#fff', marginBottom: 44}}>
        কেন ব্যবহার করবে? 🤔
      </div>
      <div style={{display: 'flex', gap: 28}}>
        {benefits.map((b, i) => {
          const t = prog(frame, 8 + i * 14, 32 + i * 14, Easing.out(Easing.back(1.9)));
          return (
            <div
              key={i}
              style={{
                width: 330,
                minHeight: 250,
                background: '#fff',
                borderRadius: 30,
                padding: '34px 30px',
                boxShadow: '0 30px 64px rgba(0,0,0,.5)',
                transform: `translateY(${(1 - t) * 110}px) rotate(${(i - 1) * 2.5}deg)`,
                opacity: t,
                textAlign: 'center',
              }}
            >
              <div style={{fontSize: 58}}>{['⚡', '🎯', '💰'][i % 3]}</div>
              <div style={{fontSize: 36, fontWeight: 800, color: NAVY, lineHeight: 1.45, marginTop: 14}}>
                {b}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Single-color CTA end card. */
const CtaCard: React.FC<{title: string; subtitle?: string}> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, 0, 26, Easing.out(Easing.back(1.7)));
  const pulse = 1 + Math.sin(frame / 7) * 0.045;
  return (
    <AbsoluteFill style={{background: ORANGE, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, padding: 60}}>
      <div
        style={{
          fontSize: 88,
          fontWeight: 900,
          color: '#fff',
          textAlign: 'center',
          lineHeight: 1.3,
          transform: `scale(${0.7 + t * 0.3})`,
          opacity: t,
          textShadow: '0 8px 0 rgba(0,0,0,.18)',
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div style={{fontSize: 42, fontWeight: 700, color: '#fff', marginTop: 18, textAlign: 'center'}}>
          {subtitle}
        </div>
      ) : null}
      <div
        style={{
          marginTop: 46,
          background: NAVY,
          color: '#fff',
          fontSize: 44,
          fontWeight: 900,
          padding: '20px 64px',
          borderRadius: 999,
          transform: `scale(${pulse})`,
          boxShadow: '0 24px 50px rgba(0,0,0,.35)',
        }}
      >
        ফলো করো ▶
      </div>
    </AbsoluteFill>
  );
};

/**
 * ListicleTemplate — the full DokhoLab-style listicle system:
 * hook tile-grid → numbered items (glowing Bengali badge + tilted title
 * pill + central demo card + karaoke caption) → benefit cards → CTA.
 * Dark navy dotted background, vivid orange accent, bold Bengali type.
 */
export const ListicleTemplate: React.FC<ListicleTemplateProps> = (p) => {
  const hook = p.hookFrames ?? 60;
  const per = p.framesPerItem ?? 90;
  const benefit = p.benefits?.length ? p.benefitFrames ?? 75 : 0;
  const cta = p.ctaFrames ?? 60;
  return (
    <AbsoluteFill>
      <DottedBackground />
      <Sequence from={0} durationInFrames={hook}>
        <HookGrid count={p.items.length} title={p.hookTitle} subtitle={p.hookSubtitle} />
      </Sequence>
      {p.items.map((item, i) => (
        <Sequence key={i} from={hook + i * per} durationInFrames={per}>
          <ListicleItemScene item={item} index={i} frames={per} />
        </Sequence>
      ))}
      {benefit > 0 ? (
        <Sequence from={hook + p.items.length * per} durationInFrames={benefit}>
          <BenefitCards benefits={p.benefits ?? []} />
        </Sequence>
      ) : null}
      <Sequence from={hook + p.items.length * per + benefit} durationInFrames={cta}>
        <CtaCard
          title={p.ctaTitle ?? 'এমন ভিডিও আরও চাও?'}
          subtitle={p.ctaSubtitle ?? 'NajmulMotion Studio দিয়ে নিজেই বানাও!'}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
