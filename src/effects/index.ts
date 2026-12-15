/**
 * NajmulMotion Studio v1.2.0 — effect-preset library.
 *
 * 19 parameterized Remotion presets (DokhoLab catalogue) + the listicle
 * template system. Every preset works standalone inside any composition:
 *
 *   import {OrbitEffect, ListicleTemplate} from './effects';
 *
 * Docs: docs/EFFECTS.md
 */
export * from './shared';
export {
  OrbitEffect,
  SnapZoom,
  ZoomPortal,
  DollyZoom,
  ZoomThroughCut,
  DigitalZoom,
} from './camera';
export {
  ChatTakeover,
  ChecklistPop,
  HeadlineStack,
  BrollOverlay,
  LiquidGlass,
  PhoneMockup,
} from './ui';
export {
  FrameEscape,
  StudioReveal,
  PaperCutout,
  MagazineCover,
  GreenScreen,
  FrameBreak,
} from './frame';
export {GrowthCurve} from './data';
export {
  ListicleTemplate,
  listicleDuration,
  type ListicleItem,
  type ListicleTemplateProps,
} from './ListicleTemplate';
export {
  EffectsShowcase,
  EFFECT_ITEMS,
  EFFECTS_SHOWCASE_PROPS,
  effectsShowcaseDuration,
} from './EffectsShowcase';

/** Catalogue metadata (name, Bengali name, one-line use). */
export const EFFECT_CATALOGUE = [
  {id: 'orbit', name: 'Orbit Effect', nameBn: 'অরবিট ইফেক্ট', use: 'Fake-3D camera orbit around a subject'},
  {id: 'chat-takeover', name: 'Chat Takeover', nameBn: 'চ্যাট টেকওভার', use: 'Chat UI grows to fullscreen'},
  {id: 'frame-escape', name: 'Frame Escape', nameBn: 'ফ্রেম এসকেপ', use: 'Subject pops out of its frame'},
  {id: 'snap-zoom', name: 'Snap Zoom', nameBn: 'স্ন্যাপ জুম', use: 'Grid to detail punch-in'},
  {id: 'checklist-pop', name: 'Checklist Pop', nameBn: 'চেকলিস্ট পপ', use: 'Staggered tasks, checks draw on'},
  {id: 'headline-stack', name: 'Headline Stack', nameBn: 'হেডলাইন স্ট্যাক', use: 'Solid/highlight/outline kinetic type'},
  {id: 'zoom-portal', name: 'Zoom Portal', nameBn: 'জুম পোর্টাল', use: 'Zoom through a frame into the scene'},
  {id: 'growth-curve', name: 'Growth Curve', nameBn: 'গ্রোথ কার্ভ', use: 'SVG draw-on graph + counter'},
  {id: 'studio-reveal', name: 'Studio Reveal', nameBn: 'স্টুডিও রিভিল', use: 'Before/after environment build-in'},
  {id: 'broll-overlay', name: 'B-roll Overlay', nameBn: 'বি-রোল ওভারলে', use: 'PiP window + timeline tracks'},
  {id: 'paper-cutout', name: 'Paper Cutout', nameBn: 'পেপার কাটআউট', use: 'Layered flat shapes, soft shadows'},
  {id: 'dolly-zoom', name: 'Dolly Zoom', nameBn: 'ডলি জুম', use: 'Subject vs background counter-scale'},
  {id: 'magazine-cover', name: 'Magazine Cover', nameBn: 'ম্যাগাজিন কভার', use: 'Editorial cover template'},
  {id: 'liquid-glass', name: 'Liquid Glass', nameBn: 'লিকুইড গ্লাস', use: 'Glassmorphism backdrop-blur card'},
  {id: 'zoom-through-cut', name: 'Zoom Through Cut', nameBn: 'জুম থ্রু কাট', use: 'Match-zoom through an object'},
  {id: 'green-screen', name: 'Green Screen', nameBn: 'গ্রিন স্ক্রিন', use: 'Chroma background replacement'},
  {id: 'frame-break', name: 'Frame Break', nameBn: 'ফ্রেম ব্রেক', use: 'Burst out of a cracked frame'},
  {id: 'digital-zoom', name: 'Digital Zoom', nameBn: 'ডিজিটাল জুম', use: 'Animated crop + focus brackets'},
  {id: 'phone-mockup', name: 'Phone Mockup', nameBn: 'ফোন মকআপ', use: 'Device frame + scrolling UI'},
] as const;
