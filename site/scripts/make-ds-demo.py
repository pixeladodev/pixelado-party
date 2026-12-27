#!/usr/bin/env python3
"""A small DS scene of our own (no game's art): on two real screens (640x960, a 160x240 grid at 4x) and on one screen as
   PiP (640x480, the map small in a corner).
   python3 site/scripts/make-ds-demo.py   (from the repository root) -> assets/images/guide/0.2.0/ds-*.png"""
import struct, zlib
W, H, Z = 160, 240, 4
def png(path):
    d = open(path, "rb").read(); i = 8; raw = b""; pal = trns = b""
    while i < len(d):
        n, t = struct.unpack(">I4s", d[i:i + 8]); c = d[i + 8:i + 8 + n]; i += 12 + n
        if t == b"IHDR": w, h, bits, kind = struct.unpack(">IIBB", c[:10]); lace = c[12]
        elif t == b"PLTE": pal = c
        elif t == b"tRNS": trns = c
        elif t == b"IDAT": raw += c
    assert lace == 0
    raw = zlib.decompress(raw); ch = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[kind]; bpp = max(1, ch * bits // 8); st = (w * ch * bits + 7) // 8
    rows, prev = [], bytearray(st)
    for y in range(h):
        f = raw[y * (st + 1)]; r = bytearray(raw[y * (st + 1) + 1:(y + 1) * (st + 1)])
        for x in range(st):
            a = r[x - bpp] if x >= bpp else 0; b = prev[x]; c = prev[x - bpp] if x >= bpp else 0
            if f == 1: r[x] = (r[x] + a) & 255
            elif f == 2: r[x] = (r[x] + b) & 255
            elif f == 3: r[x] = (r[x] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c; q = min((abs(p - a), 0, a), (abs(p - b), 1, b), (abs(p - c), 2, c))[2]; r[x] = (r[x] + q) & 255
        rows.append(r); prev = r
    def at(x, y):
        r = rows[y]
        if kind == 3:
            k = r[x] if bits == 8 else (r[x * bits // 8] >> (8 - bits - (x * bits) % 8)) & ((1 << bits) - 1)
            return (*pal[k * 3:k * 3 + 3], trns[k] if k < len(trns) else 255)
        v = r[x * ch:x * ch + ch]
        return tuple(v) if kind == 6 else (*v, 255)
    return w, h, at
C = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
px = [[C("0b1124")] * W for _ in range(H)]
def rect(x, y, w, h, c):
    for j in range(max(0, y), min(H, y + h)):
        for i in range(max(0, x), min(W, x + w)): px[j][i] = C(c)
def sprite(name, x, y):
    w, h, at = png(f"assets/characters/{name}-4x.png")
    for j in range(h // 4):
        for i in range(w // 4):
            r, g, b, a = at(i * 4 + 2, j * 4 + 2)
            if a > 127 and 0 <= y + j < H and 0 <= x + i < W: px[y + j][x + i] = (r, g, b)
# ---- top: the world
def ground(x, y, w):
    rect(x, y, w, 4, "5edb8a"); rect(x, y + 4, w, 24, "7a4b3a")
    for i in range(x + 3, x + w - 3, 9): rect(i, y + 9, 3, 2, "95604a"); rect(i + 4, y + 15, 3, 2, "633a2c")
def world(pip=False):   # with PiP the top right corner stays free for the map
    for k, c in enumerate(("101a45", "15235a", "1b2e70", "233a86")): rect(0, k * 24, W, 24, c)
    for x, y in ((12, 10), (34, 26), (58, 8), (84, 20), (104, 6), (128, 28), (147, 12), (70, 38), (20, 44), (140, 46)): rect(x, y, 1, 1, "eaf0ff"); 
    rect(122, 14, 14, 14, "ffe7a3"); rect(120, 17, 18, 8, "ffe7a3"); rect(125, 11, 8, 20, "ffe7a3")
    for x, h in ((0, 22), (18, 32), (40, 18), (62, 28), (92, 20), (116, 34), (142, 24)): rect(x, 96 - h, 26, h, "1a2a63"); rect(x + 4, 92 - h, 18, 4, "1a2a63")
    ground(0, 100, W); ground(16, 72, 42)
    rect(16, 82, 42, 18, "1a2a63"); 
    if not pip: ground(100, 58, 44); rect(100, 68, 44, 32, "1a2a63")
    for x, y in ((28, 40), (40, 36), (52, 40)) + (() if pip else ((112, 24), (124, 20))): rect(x, y, 5, 7, "ffc24a"); rect(x + 1, y - 1, 3, 9, "ffc24a"); rect(x + 2, y + 1, 1, 5, "fff0c0")
    sprite("nilo", 66, 76); sprite("lumi", 26, 48); sprite("tavo", *((112, 76) if pip else (110, 34)))
world()
# ---- bottom: the map, to touch
o = 120; rect(0, o, W, 120, "0f1734")
for x in range(0, W, 8): rect(x, o, 1, 120, "15204a")
for y in range(o, H, 8): rect(0, y, W, 1, "15204a")
rect(10, o + 14, 140, 74, "16214a"); rect(12, o + 16, 136, 70, "1b2a5e")
for a in ((20, 66, 40, 6), (56, 46, 6, 26), (56, 46, 44, 6), (96, 30, 6, 22), (96, 30, 40, 6)): rect(a[0], o + a[1], a[2], a[3], "45d4ff")
for x, y, c in ((18, 63, "5b8cff"), (56, 43, "ff7fb6"), (94, 27, "ffc24a")): rect(x, o + y, 12, 12, "0b1124"); rect(x + 2, o + y + 2, 8, 8, c)
rect(130, o + 26, 12, 14, "ff4f6e"); rect(134, o + 30, 4, 6, "ffd0d8")
for i, c in enumerate(("5b8cff", "ff7fb6", "ffc24a", "5edb8a")): rect(14 + i * 34, o + 96, 30, 16, "26336f"); rect(16 + i * 34, o + 98, 26, 12, "16214a"); rect(25 + i * 34, o + 100, 8, 8, c)
for d in range(14): rect(112 + d, o + 50 + d, 4, 3, "eaf0ff")   # the stylus
rect(110, o + 48, 3, 3, "ffffff"); rect(122, o + 60, 6, 6, "9aa8d6")
def save(name, rows):
    h, w = len(rows), len(rows[0]); out = b"".join(b"\0" + b"".join(map(bytes, r)) for r in rows)
    ck = lambda t, b: struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b))
    for lang in ("en", "es"):
        open(f"assets/images/guide/0.2.0/{name.format(lang)}", "wb").write(b"\x89PNG\r\n\x1a\n" + ck(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ck(b"IDAT", zlib.compress(out, 9)) + ck(b"IEND", b""))
big = [[c for c in row for _ in range(Z)] for row in px for _ in range(Z)]
save("ds-two-screens-{}-dual.png", big)
low = [row[:] for row in px[120:]]
world(True)
px[120:] = low
big = [[c for c in row for _ in range(Z)] for row in px for _ in range(Z)]
# PiP: the world fills the screen, the map at a third of it in the top right corner, with its frame
pip = [row[:] for row in big[:480]]
w, h, x0, y0 = 220, 165, 640 - 220 - 20, 20
for y in range(-6, h + 6):
    for x in range(-6, w + 6):
        inside = 0 <= x < w and 0 <= y < h
        pip[y0 + y][x0 + x] = big[480 + y * 480 // h][x * 640 // w] if inside else C("eaf0ff") if -4 <= x < w + 4 and -4 <= y < h + 4 else C("0b1124")
save("ds-pip-{}-vga.png", pip)
