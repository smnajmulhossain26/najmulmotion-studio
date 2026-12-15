# 🎬 Effect Presets — 19 Video Effects (v1.2.0)

NajmulMotion Studio ships a parameterized **effect-preset library** in
`src/effects/`, modelled on the DokhoLab "Claude video editing effects"
catalogue. Every preset is a plain Remotion/React component: drop it into
any composition, pass your own scene as `children`, tweak the props.

```tsx
import {OrbitEffect, GrowthCurve, ListicleTemplate} from './effects';

<OrbitEffect radiusX={180}>
  <MyScene />
</OrbitEffect>
```

All presets share the listicle visual identity: **dark navy dotted
background, vivid orange accent, bold Bengali type**, Bengali numerals.

## Catalogue

| # | Effect | বাংলা নাম | When to use | Key parameters |
|---|---|---|---|---|
| 1 | **Orbit Effect** | অরবিট ইফেক্ট | Fake-3D camera move around a subject/product | `radiusX`, `radiusY`, children |
| 2 | **Chat Takeover** | চ্যাট টেকওভার | Story told through messages; chat grows to fullscreen | `messages[]` (`from`, `text`) |
| 3 | **Frame Escape** | ফ্রেম এসকেপ | Character/object pops out of a picture frame | children |
| 4 | **Snap Zoom** | স্ন্যাপ জুম | Grid of options → punch into the chosen detail | `focusIndex`, `labels[]` |
| 5 | **Checklist Pop** | চেকলিস্ট পপ | Steps/tasks completing one by one | `tasks[]`, `title` |
| 6 | **Headline Stack** | হেডলাইন স্ট্যাক | Big kinetic headline, solid/highlight/outline layers | `lines[]` |
| 7 | **Zoom Portal** | জুম পোর্টাল | Enter a photo/screen into the next scene | children |
| 8 | **Growth Curve** | গ্রোথ কার্ভ | Savings/subscribers/money growth with counter | `from`, `to`, `unit`, `title` |
| 9 | **Studio Reveal** | স্টুডিও রিভিল | Before/after: empty room builds into a studio | children |
| 10 | **B-roll Overlay** | বি-রোল ওভারলে | Editing-process shots: PiP + timeline tracks | children |
| 11 | **Paper Cutout** | পেপার কাটআউট | Soft storybook / kids / craft look | children |
| 12 | **Dolly Zoom** | ডলি জুম | Vertigo tension: subject vs background counter-scale | children |
| 13 | **Magazine Cover** | ম্যাগাজিন কভার | "Cover star" intro, editorial posters | `masthead`, `coverLines[]`, children |
| 14 | **Liquid Glass** | লিকুইড গ্লাস | Premium glassmorphism info card over a scene | `title`, `body`, children |
| 15 | **Zoom Through Cut** | জুম থ্রু কাট | Match-zoom transition between scenes | children (second scene) |
| 16 | **Green Screen** | গ্রিন স্ক্রিন | Chroma backdrop swap to any location | children (new background) |
| 17 | **Frame Break** | ফ্রেম ব্রেক | Explosive entry, shards + crack lines | children |
| 18 | **Digital Zoom** | ডিজিটাল জুম | Camera-UI crop zoom with focus brackets, REC | `zoomTo`, children |
| 19 | **Phone Mockup** | ফোন মকআপ | App/feed demo inside a device frame | `items[]` |

Common props (`EffectProps`): `children` (your scene; a demo scene is used
when omitted), `durationInFrames`, `accent`.

Files: `camera.tsx` (1, 4, 7, 12, 15, 18) · `ui.tsx` (2, 5, 6, 10, 14, 19) ·
`frame.tsx` (3, 9, 11, 13, 16, 17) · `data.tsx` (8) ·
`shared.tsx` (tokens, badge, title pill, karaoke caption) ·
`index.ts` (exports + `EFFECT_CATALOGUE` metadata).

## Listicle template system

`ListicleTemplate` reproduces the full listicle format end-to-end:

1. **Hook** — numbered tile grid popping in under a big Bengali title.
2. **Items** — each with a **numbered glowing badge (Bengali numerals)**,
   a **tilted title pill** (Bengali title + English transliteration), a
   **central demo card**, and a **one-sentence karaoke caption** with
   word-by-word orange underlines.
3. **Benefit cards** — three white cards explaining why it matters.
4. **CTA end card** — single-color (orange) card with a pulsing button.

```tsx
import {ListicleTemplate, listicleDuration, OrbitEffect} from './effects';

const props = {
  hookTitle: '১৯টা ভিডিও ইফেক্ট!',
  items: [
    {titleBn: 'অরবিট ইফেক্ট', titleEn: 'Orbit Effect',
     caption: 'ক্যামেরা চারদিকে ঘুরবে, থ্রিডি মনে হবে!', demo: <OrbitEffect />},
    // …more items
  ],
  benefits: ['এক ক্লিকে প্রিসেট', 'বাংলা লেখা সব জায়গায়', 'সম্পূর্ণ ফ্রি'],
  framesPerItem: 60,
};
// <Composition durationInFrames={listicleDuration(props)} … />
```

## Demo

`examples/effects/effects-showcase.mp4` — all 19 effects in ~45 seconds,
listicle style (1280×720). Source: `src/effects/EffectsShowcase.tsx`
(`EFFECT_ITEMS` holds the Bengali titles/captions — copy and edit).
