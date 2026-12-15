#!/usr/bin/env python3
"""NajmulMotion Studio v1.1.0 showcase: 2D rig + kinetic text + 3D-style cube.
Deterministic frame function, locked character design (same proportions every frame)."""
import math, os, subprocess
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, DUR = 1280, 720, 30, 10
OUT = os.path.expanduser("~/workspace/najmulmotion-studio-v1.1-upgrade/files/examples/demo")
os.makedirs(OUT, exist_ok=True)
FRAMES = "/tmp/najmulmotion-showcase-frames"
os.makedirs(FRAMES, exist_ok=True)

def font(size, bold=True):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/noto/NotoSansBengali-Bold.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

F_TITLE, F_SUB, F_KIN = font(64), font(34), font(54)
SKIN, SHIRT, PANTS, HAIR = (255, 205, 160), (0, 150, 136), (38, 50, 92), (30, 30, 40)

def draw_character(d, cx, ground, t, wave=False):
    """Locked rig: fixed proportions; joints rotate by frame formulas only."""
    bob = abs(math.sin(t * 6)) * 6
    hip_y = ground - 150 - bob
    shoulder_y = hip_y - 110
    head_cy = shoulder_y - 62
    swing = math.sin(t * 6) * 34
    # legs (fixed length 150, jointed at hip)
    for sgn, ph in [(1, swing), (-1, -swing)]:
        foot_x, foot_y = cx + ph, ground - max(0, math.sin(t * 6 + (0 if sgn > 0 else math.pi))) * 22
        knee_x, knee_y = (cx + foot_x) / 2 + sgn * 8, (hip_y + foot_y) / 2
        d.line([cx, hip_y, knee_x, knee_y, foot_x, foot_y], fill=PANTS, width=26, joint="curve")
        d.ellipse([foot_x - 20, foot_y - 10, foot_x + 24, foot_y + 8], fill=(20, 20, 20))
    # torso
    d.rounded_rectangle([cx - 52, shoulder_y, cx + 52, hip_y + 16], 26, fill=SHIRT)
    # arms (fixed length, jointed at shoulder)
    for sgn in (1, -1):
        sx, sy = cx + sgn * 48, shoulder_y + 18
        if wave and sgn == 1:
            ang = -0.95 + math.sin(t * 10) * 0.4
            hx, hy = sx + math.cos(ang) * 118, sy + math.sin(ang) * 118
            ex, ey = sx + math.cos(ang) * 60, sy + math.sin(ang) * 60
        else:
            ph = -swing if sgn > 0 else swing
            hx, hy = sx + ph * 0.8, sy + 112
            ex, ey = (sx + hx) / 2 + sgn * 10, (sy + hy) / 2
        d.line([sx, sy, ex, ey, hx, hy], fill=SKIN, width=22, joint="curve")
        d.ellipse([hx - 15, hy - 15, hx + 15, hy + 15], fill=SKIN)
    # head (locked design)
    d.ellipse([cx - 54, head_cy - 58, cx + 54, head_cy + 58], fill=SKIN)
    d.pieslice([cx - 56, head_cy - 66, cx + 56, head_cy + 30], 180, 360, fill=HAIR)
    blink = (t % 2.4) > 2.28
    for sgn in (1, -1):
        ex = cx + sgn * 20
        if blink:
            d.line([ex - 9, head_cy + 2, ex + 9, head_cy + 2], fill=(20, 20, 20), width=4)
        else:
            d.ellipse([ex - 7, head_cy - 6, ex + 7, head_cy + 10], fill=(20, 20, 20))
    d.arc([cx - 22, head_cy + 8, cx + 22, head_cy + 42], 15, 165, fill=(150, 70, 60), width=5)

def draw_cube(d, cx, cy, size, t):
    """Rotating 3D-style cube (projected vertices, painter's faces)."""
    a = t * 0.9
    verts = [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
    proj = []
    for x, y, z in verts:
        xr = x * math.cos(a) + z * math.sin(a)
        zr = -x * math.sin(a) + z * math.cos(a)
        yr = y * math.cos(0.5) - zr * math.sin(0.5)
        scale = size / (2.6 + zr * 0.35)
        proj.append((cx + xr * scale, cy + yr * scale, zr))
    faces = [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    colors = [(255,87,87),(87,180,255),(255,196,64),(120,230,140),(190,130,255),(255,140,200)]
    order = sorted(range(6), key=lambda i: -sum(proj[v][2] for v in faces[i]))
    for i in order:
        pts = [(proj[v][0], proj[v][1]) for v in faces[i]]
        d.polygon(pts, fill=colors[i], outline=(255,255,255), width=3)

def kinetic(d, text, cx, cy, t, t0, color):
    words = text.split()
    x = cx - d.textlength(text, font=F_KIN) / 2
    for i, w in enumerate(words):
        p = min(1, max(0, (t - t0 - i * 0.22) / 0.3))
        if p > 0:
            y = cy + (1 - p) * 60
            d.text((x, y), w, font=F_KIN, fill=color, stroke_width=2, stroke_fill=(10, 16, 40))
        x += d.textlength(w + " ", font=F_KIN)

for f in range(FPS * DUR):
    t = f / FPS
    img = Image.new("RGB", (W, H), (14, 22, 52))
    d = ImageDraw.Draw(img)
    for i in range(46):  # stars
        sx, sy = (i * 173) % W, (i * 97) % 430
        r = 2 + (i % 3)
        d.ellipse([sx, sy, sx + r, sy + r], fill=(200, 215, 255))
    d.rectangle([0, 560, W, H], fill=(24, 60, 44))
    d.ellipse([1060, 60, 1170, 170], fill=(255, 214, 90))  # sun/moon
    # 3D cube right side, appears after 4s, grows in
    if t > 4:
        s = min(1, (t - 4) / 0.8) * 150
        draw_cube(d, 980, 330, s, t)
        d.text((980, 520), "3D", font=F_SUB, fill=(255,255,255), anchor="mm")
    # character walks in 0-3s, stands/waves after
    cx = 180 + min(1, t / 3) * 330
    draw_character(d, cx, 640, t if t < 3 else 3 + (t - 3) * 0.35, wave=t >= 3)
    # kinetic text
    if t < 4:
        kinetic(d, "2D RIG CARTOON", 640, 90, t, 0.3, (255, 214, 90))
    elif t < 7:
        kinetic(d, "KINETIC TEXT + MOTION", 640, 90, t, 4.2, (120, 230, 255))
    else:
        kinetic(d, "NAJMULMOTION STUDIO v1.1", 640, 90, t, 7.2, (255, 255, 255))
    d.text((640, 676), "NajmulMotion Studio — story to animation, all from code",
           font=F_SUB, fill=(230, 238, 255), anchor="mm")
    img.save(f"{FRAMES}/f{f:04d}.png")

subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS),
                "-i", f"{FRAMES}/f%04d.png",
                "-f", "lavfi", "-i", "sine=frequency=523:duration=10",
                "-f", "lavfi", "-i", "sine=frequency=784:duration=10",
                "-filter_complex", "[1:a][2:a]amix=inputs=2:duration=first,volume=0.12,afade=t=out:st=9:d=1[a]",
                "-map", "0:v", "-map", "[a]", "-c:v", "libx264", "-crf", "20",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest",
                f"{OUT}/najmulmotion-showcase.mp4"], check=True)
print("done", f"{OUT}/najmulmotion-showcase.mp4")
