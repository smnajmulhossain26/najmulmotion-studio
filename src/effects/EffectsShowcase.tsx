import React from 'react';
import '@fontsource/noto-sans-bengali/700.css';
import '@fontsource/noto-sans-bengali/800.css';
import '@fontsource/noto-sans-bengali/900.css';
import {ListicleItem, ListicleTemplate, listicleDuration} from './ListicleTemplate';
import {OrbitEffect, SnapZoom, ZoomPortal, DollyZoom, ZoomThroughCut, DigitalZoom} from './camera';
import {ChatTakeover, ChecklistPop, HeadlineStack, BrollOverlay, LiquidGlass, PhoneMockup} from './ui';
import {FrameEscape, StudioReveal, PaperCutout, MagazineCover, GreenScreen, FrameBreak} from './frame';
import {GrowthCurve} from './data';

/** The 19 effect presets as listicle items (Bengali title + caption). */
export const EFFECT_ITEMS: ListicleItem[] = [
  {titleBn: 'অরবিট ইফেক্ট', titleEn: 'Orbit Effect', caption: 'ক্যামেরা চারদিকে ঘুরবে, থ্রিডি মনে হবে!', demo: <OrbitEffect />},
  {titleBn: 'চ্যাট টেকওভার', titleEn: 'Chat Takeover', caption: 'ছোট চ্যাট বড় হয়ে পুরো স্ক্রিন দখল করবে!', demo: <ChatTakeover />},
  {titleBn: 'ফ্রেম এসকেপ', titleEn: 'Frame Escape', caption: 'চরিত্র ফ্রেম থেকে লাফ দিয়ে বেরিয়ে আসবে!', demo: <FrameEscape />},
  {titleBn: 'স্ন্যাপ জুম', titleEn: 'Snap Zoom', caption: 'গ্রিড থেকে এক ঝটকায় ডিটেইলে জুম!', demo: <SnapZoom />},
  {titleBn: 'চেকলিস্ট পপ', titleEn: 'Checklist Pop', caption: 'কাজের তালিকায় একে একে টিক পড়বে!', demo: <ChecklistPop />},
  {titleBn: 'হেডলাইন স্ট্যাক', titleEn: 'Headline Stack', caption: 'বড় বড় লেখা স্তরে স্তরে সাজবে!', demo: <HeadlineStack />},
  {titleBn: 'জুম পোর্টাল', titleEn: 'Zoom Portal', caption: 'ছবির ভেতর দিয়ে ঢুকে যাও নতুন সিনে!', demo: <ZoomPortal />},
  {titleBn: 'গ্রোথ কার্ভ', titleEn: 'Growth Curve', caption: 'গ্রাফ আঁকা হবে, টাকার অঙ্ক বাড়বে!', demo: <GrowthCurve />},
  {titleBn: 'স্টুডিও রিভিল', titleEn: 'Studio Reveal', caption: 'ফাঁকা ঘর সাজবে পুরো স্টুডিও হয়ে!', demo: <StudioReveal />},
  {titleBn: 'বি-রোল ওভারলে', titleEn: 'B-roll Overlay', caption: 'মূল ভিডিওর ওপর ছোট ভিডিও আর টাইমলাইন!', demo: <BrollOverlay />},
  {titleBn: 'পেপার কাটআউট', titleEn: 'Paper Cutout', caption: 'রঙিন কাগজের স্তরে মিষ্টি আর্ট স্টাইল!', demo: <PaperCutout />},
  {titleBn: 'ডলি জুম', titleEn: 'Dolly Zoom', caption: 'চরিত্র বড় হবে, পেছনের দৃশ্য সরে যাবে!', demo: <DollyZoom />},
  {titleBn: 'ম্যাগাজিন কভার', titleEn: 'Magazine Cover', caption: 'তুমিই ম্যাগাজিনের কভার স্টার!', demo: <MagazineCover />},
  {titleBn: 'লিকুইড গ্লাস', titleEn: 'Liquid Glass', caption: 'ঝাপসা কাচের কার্ডে প্রিমিয়াম লুক!', demo: <LiquidGlass />},
  {titleBn: 'জুম থ্রু কাট', titleEn: 'Zoom Through Cut', caption: 'জুম করে ঢুকেই কাট, নতুন সিন!', demo: <ZoomThroughCut />},
  {titleBn: 'গ্রিন স্ক্রিন', titleEn: 'Green Screen', caption: 'সবুজ পর্দা বদলে যেকোনো জায়গা!', demo: <GreenScreen />},
  {titleBn: 'ফ্রেম ব্রেক', titleEn: 'Frame Break', caption: 'ফ্রেম ভেঙে ধামাকা এন্ট্রি!', demo: <FrameBreak />},
  {titleBn: 'ডিজিটাল জুম', titleEn: 'Digital Zoom', caption: 'ক্যামেরার ফোকাস বক্সসহ জুম ইন!', demo: <DigitalZoom />},
  {titleBn: 'ফোন মকআপ', titleEn: 'Phone Mockup', caption: 'ফোনের স্ক্রিনে স্ক্রল হবে তোমার ফিড!', demo: <PhoneMockup />},
];

export const EFFECTS_SHOWCASE_PROPS = {
  hookTitle: '১৯টা ভিডিও ইফেক্ট!',
  hookSubtitle: 'Claude দিয়ে এডিটিং — এখন NajmulMotion-এ ফ্রি',
  items: EFFECT_ITEMS,
  benefits: ['এক ক্লিকে প্রিসেট, কোড বদলালেই নতুন লুক', 'বাংলা লেখা আর সংখ্যা সব জায়গায়', 'সম্পূর্ণ ফ্রি আর ওপেন সোর্স'],
  ctaTitle: 'এবার তোমার পালা!',
  ctaSubtitle: 'NajmulMotion Studio — গল্প থেকে অ্যানিমেশন ভিডিও',
  framesPerItem: 60,
  hookFrames: 60,
  benefitFrames: 75,
  ctaFrames: 60,
};

export const effectsShowcaseDuration = (): number =>
  listicleDuration(EFFECTS_SHOWCASE_PROPS);

/** 19 effects in ~45 seconds, listicle style. 1280x720 @30fps. */
export const EffectsShowcase: React.FC = () => (
  <ListicleTemplate {...EFFECTS_SHOWCASE_PROPS} />
);
