# Character Consistency Rules

Goal: the character looks identical in frame 1 and frame 10,000 — face,
hands, legs, shape, outfit, design.

1. **Single source of truth.** All design values live in one CHARACTER object.
   Scenes import it; no scene hard-codes a color or proportion.
2. **Rig, don't redraw.** Head/torso/arms/legs are jointed vector parts.
   Hands are fixed circles at limb ends; feet/shoes fixed shapes. A limb can
   rotate but never change length, thickness or shape.
3. **Deterministic motion.** Joint angles = f(frame). Same frame → same pose,
   forever. No random drift.
4. **Locked mouth set.** 9 Rhubarb shapes only; mouth position/size anchored
   to the head circle.
5. **Locked expressions.** Blink = eyelid scale formula; emotion variants are
   pre-defined eye/brow/mouth combos.
6. **Outline discipline.** Same outline color/width everywhere; flat fills.
7. **Scale discipline.** Character height constant per scene unless camera
   zoom is scripted; ground line fixed so feet never float/sink.
8. **Frame checks.** Extract stills per scene; compare against the character
   sheet; fix the rig, never patch a single frame.
