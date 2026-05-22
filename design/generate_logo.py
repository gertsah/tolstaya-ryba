"""
Генератор логотипа-маскота «Толстая Рыба» — фугу-джентльмен.
Из ОДНОЙ геометрии создаёт два файла:
  - fugu-logo.svg  (вектор для сайта, сгруппирован для анимации надувания)
  - fugu-logo.png  (растр через Pillow, для визуальной проверки)
Координаты общие => проверка PNG валидирует SVG.
"""

import math
from PIL import Image, ImageDraw

# ----------------------------------------------------------------------------
W = H = 1000
ORANGE = (234, 74, 31)            # #EA4A1F
ORANGE_HEX = "#EA4A1F"
cx = 500.0
cy = 565.0
rb = 298.0                        # радиус тела

SS = 3                            # супер-сэмплинг для сглаживания PNG

# ----------------------------------------------------------------------------
# Хелперы геометрии
def cubic(p0, p1, p2, p3, n=24):
    pts = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        x = mt**3*p0[0] + 3*mt*mt*t*p1[0] + 3*mt*t*t*p2[0] + t**3*p3[0]
        y = mt**3*p0[1] + 3*mt*mt*t*p1[1] + 3*mt*t*t*p2[1] + t**3*p3[1]
        pts.append((x, y))
    return pts

def quad(p0, p1, p2, n=20):
    pts = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        x = mt*mt*p0[0] + 2*mt*t*p1[0] + t*t*p2[0]
        y = mt*mt*p0[1] + 2*mt*t*p1[1] + t*t*p2[1]
        pts.append((x, y))
    return pts

def mir(p):                       # зеркало относительно вертикали x=cx
    return (2*cx - p[0], p[1])

def rot(p, pivot, deg):
    a = math.radians(deg)
    dx, dy = p[0]-pivot[0], p[1]-pivot[1]
    return (pivot[0] + dx*math.cos(a) - dy*math.sin(a),
            pivot[1] + dx*math.sin(a) + dy*math.cos(a))

def heart(hx, hy, s, n=36):
    pts = []
    for i in range(n):
        t = 2*math.pi*i/n
        x = 16*math.sin(t)**3
        y = 13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t)
        pts.append((hx + x*s/16.0, hy - y*s/16.0))
    return pts

# ----------------------------------------------------------------------------
# 1. ШИПЫ (звёздные треугольники вокруг тела; верхний сектор под шляпой пропускаем)
N_SPIKES = 40
spikes = []
for i in range(N_SPIKES):
    ang = 2*math.pi*i/N_SPIKES - math.pi/2
    da = (ang + math.pi/2)
    while da > math.pi: da -= 2*math.pi
    while da < -math.pi: da += 2*math.pi
    if abs(da) < math.radians(34):           # сектор под цилиндром — без шипов
        continue
    apex_r = 352 + 12*math.sin(i*2.3)        # лёгкая «рукотворная» вариация
    half = (2*math.pi/N_SPIKES) * 0.42
    base_r = rb - 6
    apex = (cx + apex_r*math.cos(ang), cy + apex_r*math.sin(ang))
    b1 = (cx + base_r*math.cos(ang-half), cy + base_r*math.sin(ang-half))
    b2 = (cx + base_r*math.cos(ang+half), cy + base_r*math.sin(ang+half))
    spikes.append([b1, apex, b2])

# ----------------------------------------------------------------------------
# 2. БОКОВЫЕ ПЛАВНИКИ (маленькие «ушки»)
def fin(angle_deg, length=120, width=64, flip=False):
    a = math.radians(angle_deg)
    bx, by = cx + (rb-10)*math.cos(a), cy + (rb-10)*math.sin(a)   # основание у тела
    tx, ty = cx + (rb+length)*math.cos(a), cy + (rb+length)*math.sin(a)  # кончик
    # перпендикуляр
    px, py = -math.sin(a), math.cos(a)
    p0 = (bx + px*width*0.5, by + py*width*0.5)
    p1 = (bx - px*width*0.5, by - py*width*0.5)
    c_top = cubic(p0, (bx+px*width*0.5+ (tx-bx)*0.4, by+py*width*0.5+(ty-by)*0.4),
                  (tx+px*width*0.12, ty+py*width*0.12), (tx, ty), 16)
    c_bot = cubic((tx, ty), (tx-px*width*0.12, ty-py*width*0.12),
                  (bx-px*width*0.5+(tx-bx)*0.4, by-py*width*0.5+(ty-by)*0.4), p1, 16)
    return c_top + c_bot

fin_left = fin(202, length=115, width=70)
fin_right = fin(338, length=115, width=70)

# ----------------------------------------------------------------------------
# 3. ЛИЦО
eye_y = 480.0
left_eye = (cx-100, eye_y, 16)                 # (x,y,r) залитый
mono_c = (cx+95, eye_y)
mono_outer_r = 72
mono_lens_r = 50
pupil = (cx+95, eye_y, 22)

# цепочка монокля
chain_path = quad((cx+95+50, eye_y+52), (cx+185, eye_y+150), (cx+150, eye_y+260), 9)

# брови
brow_left = [(cx-138, 440), (cx-66, 456)]
brow_right = [(cx+46, 392), (cx+126, 372)]

# усы (правая половина, потом зеркалим)
y0 = 522
A  = (cx+6, 532)
top = cubic(A, (cx+95, 506), (cx+185, 520), (cx+250, 560), 22) \
    + cubic((cx+250, 560), (cx+285, 588), (cx+288, 628), (cx+262, 656), 16)
under = cubic((cx+262, 656), (cx+250, 624), (cx+205, 612), (cx+168, 626), 16) \
      + cubic((cx+168, 626), (cx+120, 642), (cx+70, 636), (cx+10, 602), 18)
right_half = top + under
left_half = [mir(p) for p in reversed(right_half)]
mustache = right_half + left_half

# пятна-сердечки на «бороде»
spots = []
row = 0
for sy in range(648, 828, 40):
    offset = 23 if row % 2 else 0
    for sx in range(int(cx-200), int(cx+201), 46):
        hx = sx + offset
        d = math.hypot(hx-cx, sy-cy)
        if d <= rb-34 and not (sy < 690 and abs(hx-cx) < 250):
            spots.append(heart(hx, sy, 11))
    row += 1

# ----------------------------------------------------------------------------
# 4. ЦИЛИНДР (строим, затем поворачиваем)
hat_pivot = (cx, 290)
brim_c = (cx, 296); brim_rx, brim_ry = 200, 34
crown_pts = [(cx-105, 285), (cx+105, 285), (cx+118, 120), (cx-118, 120)]
band_pts = [(cx-104, 226), (cx+104, 226), (cx+107, 260), (cx-107, 260)]

HAT_ROT = -5
def rh(p): return rot(p, hat_pivot, HAT_ROT)
crown_pts = [rh(p) for p in crown_pts]
band_pts = [rh(p) for p in band_pts]
# брим: эллипс -> сэмплируем в полигон, чтобы повернуть
brim_poly = []
for i in range(48):
    t = 2*math.pi*i/48
    brim_poly.append(rh((brim_c[0]+brim_rx*math.cos(t), brim_c[1]+brim_ry*math.sin(t))))

# ============================================================================
# PNG через Pillow (супер-сэмплинг)
# ============================================================================
def S(p): return (p[0]*SS, p[1]*SS)
def Spoly(poly): return [S(p) for p in poly]

img = Image.new("RGBA", (W*SS, H*SS), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

def thick_line(p0, p1, w):
    d.line([S(p0), S(p1)], fill=ORANGE, width=int(w*SS))
    r = w*SS/2
    for p in (p0, p1):
        d.ellipse([p[0]*SS-r, p[1]*SS-r, p[0]*SS+r, p[1]*SS+r], fill=ORANGE)

def ring(c, rr, w):  # кольцо (stroke)
    r_out = (rr + w/2)*SS; r_in = (rr - w/2)*SS
    d.ellipse([c[0]*SS-r_out, c[1]*SS-r_out, c[0]*SS+r_out, c[1]*SS+r_out], fill=ORANGE)
    d.ellipse([c[0]*SS-r_in, c[1]*SS-r_in, c[0]*SS+r_in, c[1]*SS+r_in], fill=(0,0,0,0))

def disc(c, rr):
    d.ellipse([c[0]*SS-rr*SS, c[1]*SS-rr*SS, c[0]*SS+rr*SS, c[1]*SS+rr*SS], fill=ORANGE)

# порядок: шипы -> тело(кольцо) -> плавники -> лицо -> цилиндр
for sp in spikes:
    d.polygon(Spoly(sp), fill=ORANGE)
ring((cx, cy), rb, 13)
for f in (fin_left, fin_right):
    d.polygon(Spoly(f), fill=ORANGE)
# лицо
disc((left_eye[0], left_eye[1]), left_eye[2])
ring(mono_c, mono_outer_r, 13)
ring(mono_c, mono_lens_r, 4)
disc((pupil[0], pupil[1]), pupil[2])
for p in chain_path:
    disc(p, 7)
thick_line(brow_left[0], brow_left[1], 15)
thick_line(brow_right[0], brow_right[1], 15)
d.polygon(Spoly(mustache), fill=ORANGE)
for sp in spots:
    d.polygon(Spoly(sp), fill=ORANGE)
# цилиндр
d.polygon(Spoly(brim_poly), fill=ORANGE)
# crown — контур (рисуем линиями с круглыми углами)
cp = crown_pts + [crown_pts[0]]
for i in range(len(cp)-1):
    thick_line(cp[i], cp[i+1], 13)
# вырезаем внутренность короны (transparent) поверх — рисуем чуть меньший полигон прозрачным,
# но проще: корона уже контур из линий, внутренность осталась прозрачной. Добавим околыш:
d.polygon(Spoly(band_pts), fill=ORANGE)

img = img.resize((W, H), Image.LANCZOS)
img.save("design/fugu-logo.png")
print("PNG saved -> design/fugu-logo.png")

# ============================================================================
# SVG (та же геометрия)
# ============================================================================
def poly_svg(poly, **attr):
    pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in poly)
    a = " ".join(f'{k.replace("_","-")}="{v}"' for k, v in attr.items())
    return f'<polygon points="{pts}" {a}/>'

def circ_svg(c, r, **attr):
    a = " ".join(f'{k.replace("_","-")}="{v}"' for k, v in attr.items())
    return f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="{r:.1f}" {a}/>'

def line_svg(p0, p1, w):
    return (f'<line x1="{p0[0]:.1f}" y1="{p0[1]:.1f}" x2="{p1[0]:.1f}" y2="{p1[1]:.1f}" '
            f'stroke="{ORANGE_HEX}" stroke-width="{w}" stroke-linecap="round"/>')

S_spikes = "\n    ".join(poly_svg(sp, fill=ORANGE_HEX) for sp in spikes)
S_fins = "\n    ".join(poly_svg(f, fill=ORANGE_HEX) for f in (fin_left, fin_right))
S_chain = "\n    ".join(circ_svg(p, 7, fill=ORANGE_HEX) for p in chain_path)
S_spots = "\n    ".join(poly_svg(sp, fill=ORANGE_HEX) for sp in spots)

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Толстая Рыба — фугу-джентльмен">
  <!-- Логотип сгруппирован для анимации: #fugu целиком масштабируется (надувание),
       #spikes можно дополнительно вытягивать. transform-box/origin задаются в CSS. -->
  <g id="fugu" fill="none">
    <g id="spikes">
    {S_spikes}
    </g>
    <g id="body">
      {circ_svg((cx,cy), rb, fill="none", stroke=ORANGE_HEX, stroke_width=13)}
    </g>
    <g id="fins">
    {S_fins}
    </g>
    <g id="face">
      {circ_svg((left_eye[0],left_eye[1]), left_eye[2], fill=ORANGE_HEX)}
      {circ_svg(mono_c, mono_outer_r, fill="none", stroke=ORANGE_HEX, stroke_width=13)}
      {circ_svg(mono_c, mono_lens_r, fill="none", stroke=ORANGE_HEX, stroke_width=4)}
      {circ_svg((pupil[0],pupil[1]), pupil[2], fill=ORANGE_HEX)}
      <g id="chain">
    {S_chain}
      </g>
      {line_svg(brow_left[0], brow_left[1], 15)}
      {line_svg(brow_right[0], brow_right[1], 15)}
      {poly_svg(mustache, fill=ORANGE_HEX)}
      <g id="spots">
    {S_spots}
      </g>
    </g>
    <g id="hat">
      {poly_svg(brim_poly, fill=ORANGE_HEX)}
      {poly_svg(crown_pts, fill="none", stroke=ORANGE_HEX, stroke_width=13, stroke_linejoin="round")}
      {poly_svg(band_pts, fill=ORANGE_HEX)}
    </g>
  </g>
</svg>
'''
with open("design/fugu-logo.svg", "w", encoding="utf-8") as f:
    f.write(svg)
print("SVG saved -> design/fugu-logo.svg")
