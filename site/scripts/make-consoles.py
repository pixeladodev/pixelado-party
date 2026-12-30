#!/usr/bin/env python3
"""The consoles of the site, in pixel art (4 px a pixel, transparent around): RG DS and RG DS Plus open, RG34XXSP open, RG40XXH.
     python3 make-consoles.py OUT_DIR    -> <name>-blank.png for each, and its size and screens in sprite pixels
   They share one scale (about 1.33 px a millimetre), so side by side they keep their real sizes. Buttons carry no letters.
   Every screen is exactly 4:3, or 3:2 in the RG34XXSP."""
import math
import struct
import sys
import zlib

K = 4
hexc = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
PAL = {
    "plus-blue": dict(dish="504F9B", body="46458E", light="7C7BCB", soft="504F9B", shade="35346F", deep="16153A", line="2B2A5E", btn="3B3A7C", blight="7170BE", bshade="232250", mark="E6E8FF", hole="1A1944", stripe="E6E8FF"),
    "plus-pink": dict(dish="F2C3C0", body="F2C3C0", light="FFEBE8", soft="F8D2CF", shade="DDA6A4", deep="6B4250", line="D39A99", btn="FAD9D6", blight="FFF6F4", bshade="C98F90", mark="C98F90", hole="8F5A63", stripe="FFF6F4"),
    "white": dict(dish="E4E7F0", body="EEF0F6", light="FFFFFF", soft="F7F8FC", shade="CBD1E0", deep="565D78", line="BAC1D4", btn="F6F7FB", blight="FFFFFF", bshade="A9B1C8", mark="B4BCD0", hole="4A5068", stripe="3FC56B"),
    "cyan": dict(dish="5CCED8", body="48C1CD", light="96EBEF", soft="5CCED8", shade="309FAF", deep="0C3F4C", line="2890A1", btn="41B8C7", blight="A2F0F3", bshade="217D8D", mark="2890A1", hole="0F4B58", stripe="C9D6DC"),
    "yellow": dict(dish="62646E", body="F2C320", light="FFE884", soft="F8D24A", shade="CE9C10", deep="543A06", line="BD8B0C", btn="4C4E57", blight="7E818C", bshade="2C2D34", mark="4C4E57", hole="7A5805", stripe="5FE0B4"),
    "cream": dict(dish="6B6B73", body="DDD3C8", light="F7F0E8", soft="E6DDD3", shade="B9ACA0", deep="433C3A", line="A79A8F", btn="55555C", blight="85858E", bshade="33333A", mark="33333A", hole="6A6058", stripe="F7F0E8"),
}
RED = ("C9213F", "F0647A", "8A1029")
PLUM = ("96257A", "CC62B2", "5E124B")
INK = ("2B2B32", "62626E", "15151A")
GLASS, RIM = hexc("05070E"), hexc("0C0E18")


class Art:
    def __init__(self, w, h, pal):
        self.w, self.h, self.screens = w, h, []
        self.c = {k: hexc(v) for k, v in PAL[pal].items()}
        self.g = [[None] * w for _ in range(h)]

    def put(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.g[y][x] = (self.c.get(c) or hexc(c)) if isinstance(c, str) else c

    def rect(self, x, y, w, h, c):
        for j in range(y, y + h):
            for i in range(x, x + w):
                self.put(i, j, c)

    @staticmethod
    def inside(i, j, w, h, r):
        """a w x h box whose corners (tl, tr, br, bl) are stepped arcs"""
        if not (0 <= i < w and 0 <= j < h):
            return False
        for (cx, cy, rr, sx, sy) in ((r[0], r[0], r[0], -1, -1), (w - r[1], r[1], r[1], 1, -1),
                                     (w - r[2], h - r[2], r[2], 1, 1), (r[3], h - r[3], r[3], -1, 1)):
            dx, dy = (i + .5 - cx) * sx, (j + .5 - cy) * sy
            if rr and dx > 0 and dy > 0 and dx * dx + dy * dy > rr * rr:
                return False
        return True

    def shell(self, x, y, w, h, r):
        """a moulded part: outline, a light edge above and at the left, a shade below and at the right"""
        ins = lambda i, j: self.inside(i, j, w, h, r)
        for j in range(h):
            for i in range(w):
                if not ins(i, j):
                    continue
                out = lambda d: not (ins(i - d, j) and ins(i + d, j) and ins(i, j - d) and ins(i, j + d))
                c = "body"
                if out(1):
                    c = "deep"
                elif not ins(i, j - 2) or not ins(i - 2, j):
                    c = "light"
                elif not ins(i, j + 4) or not ins(i + 3, j):
                    c = "shade"
                elif not ins(i, j - 4):
                    c = "soft"
                self.put(x + i, y + j, c)

    def screen(self, x, y, w, h, f=5, frame=True):
        """the panel's frame, in the body's colour, and the glass"""
        if frame:
            self.rect(x - f, y - f, w + 2 * f, h + 2 * f, "line")
            self.rect(x - f + 1, y - f + 1, w + 2 * f - 1, h + 2 * f - 1, "light")
            self.rect(x - f + 1, y - f + 1, w + 2 * f - 2, h + 2 * f - 2, "soft")
        self.rect(x - 1, y - 1, w + 2, h + 2, RIM)
        self.rect(x, y, w, h, GLASS)
        self.screens.append((x * K, y * K, w * K, h * K))

    def disc(self, cx, cy, r, c, dy=0):
        for j in range(-r - 1, r + 2):
            for i in range(-r - 1, r + 2):
                if i * i + j * j <= r * r + r * .6:
                    self.put(cx + i, cy + j + dy, c)

    def button(self, cx, cy, r, tone=("btn", "blight", "bshade")):
        btn, lit, low = tone
        self.disc(cx, cy, r + 1, "line"); self.disc(cx, cy, r, low, 1); self.disc(cx, cy, r, btn)
        for j in range(-r, r + 1):          # a lit crescent at the top left
            for i in range(-r, r + 1):
                d, e = i * i + j * j, (i - 1) ** 2 + (j - 1) ** 2
                if d <= r * r + r * .6 and e > (r - .4) ** 2 and i + j < 0:
                    self.put(cx + i, cy + j, lit)

    def face(self, cx, cy, off, r, x=None, y=None, a=None, b=None):
        std = ("btn", "blight", "bshade")
        for dx, dy, tone in ((0, -off, x), (-off, 0, y), (off, 0, a), (0, off, b)):
            self.button(cx + dx, cy + dy, r, tone or std)

    def pill(self, cx, cy):
        for w, h, c, dy in ((11, 7, "line", 0), (9, 5, "bshade", 1), (9, 5, "btn", 0)):
            for j in range(h):
                cut = 2 if j in (0, h - 1) else 1 if j in (1, h - 2) and h > 5 else 0
                self.rect(cx - w // 2 + cut, cy - h // 2 + j + dy, w - 2 * cut, 1, c)
        self.rect(cx - 2, cy - 2, 5, 1, "blight")

    def dpad(self, cx, cy, a=14, t=4):
        for grow, c, dy in ((1, "line", 0), (0, "bshade", 1), (0, "btn", 0)):
            self.rect(cx - a - grow, cy - t - grow + dy, 2 * (a + grow) + 1, 2 * (t + grow) + 1, c)
            self.rect(cx - t - grow, cy - a - grow + dy, 2 * (t + grow) + 1, 2 * (a + grow) + 1, c)
        self.rect(cx - a, cy - t, a - t, 1, "blight"); self.rect(cx + t + 1, cy - t, a - t, 1, "blight"); self.rect(cx - t, cy - a, 2 * t + 1, 1, "blight")
        for x, y, w, h in ((cx - a + 4, cy, 4, 1), (cx + a - 7, cy, 4, 1), (cx, cy - a + 4, 1, 4), (cx, cy + a - 7, 1, 4)):
            self.rect(x, y, w, h, "mark")

    def stick(self, cx, cy, well=15, cap=9, ring=None, floor="bshade"):
        self.disc(cx, cy, well, "light", 1); self.disc(cx, cy, well, "line"); self.disc(cx, cy, well - 2, floor)
        if ring:                            # a ring of lights around it
            r = well - 1
            for j in range(-r, r + 1):
                for i in range(-r, r + 1):
                    if (r - 3.4) ** 2 < i * i + j * j <= r * r + r * .6:
                        self.put(cx + i, cy + j, ring[int((math.atan2(j, i) / (2 * math.pi) + 1) * len(ring) + .5) % len(ring)])
        self.disc(cx, cy, cap + 1, "deep", 0 if ring else 1); self.disc(cx, cy, cap, "btn")
        self.disc(cx, cy, cap - 3, "bshade"); self.disc(cx, cy, cap - 3, "dish", 1); self.disc(cx, cy, cap - 4, "dish")
        self.rect(cx - cap + 3, cy - cap + 2, 5, 1, "blight"); self.rect(cx - cap + 2, cy - cap + 3, 2, 2, "blight")

    def stripes(self, *ys):
        for y in ys:
            self.rect(self.w - 6, y, 5, 2, "stripe")

    def hinge(self, y, h, parts):
        self.rect(4, y, self.w - 8, h + 1, "deep")
        for x, w in parts:
            self.rect(x, y, w, h, "deep"); self.rect(x + 1, y + 1, w - 2, h - 2, "body"); self.rect(x + 1, y + 2, w - 2, 2, "light"); self.rect(x + 1, y + h - 4, w - 2, 3, "shade")

    def studs(self, xs, ys):
        for x in xs:
            for y in ys:
                self.rect(x - 2, y - 2, 5, 5, "shade"); self.rect(x - 2, y - 2, 4, 4, "soft")

    def speaker(self, cx, cy):
        for y, xs in ((-5, (-3, 3)), (0, (-6, 0, 6)), (5, (-3, 3))):
            for x in xs:
                self.rect(cx + x - 1, cy + y - 1, 2, 2, "hole")

    def png(self):
        rows = []
        for r in self.g:
            line = b"".join(bytes(c or (0, 0, 0, 0)) * K for c in r)
            rows += [b"\0" + line] * K
        ch = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
        return (b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", self.w * K, self.h * K, 8, 6, 0, 0, 0)) +
                ch(b"IDAT", zlib.compress(b"".join(rows), 9)) + ch(b"IEND", b""))


def ds_plus(pal):
    a = Art(222, 236, pal)
    a.shell(0, 0, 222, 110, (11, 11, 3, 3)); a.shell(0, 118, 222, 118, (3, 3, 14, 14))
    a.hinge(108, 12, ((2, 17), (20, 182), (203, 17))); a.rect(110, 112, 2, 4, "hole")
    a.screen(47, 7, 128, 96); a.screen(47, 128, 128, 96)
    a.speaker(21, 54); a.speaker(200, 54); a.studs((21, 200), (15, 94))
    a.dpad(21, 148); a.stick(21, 187); a.button(13, 217, 4); a.button(29, 217, 4)
    a.face(200, 157, 11, 5); a.button(191, 203, 3); a.button(191, 216, 3)      # START and SELECT
    a.stripes(136, 142)
    return a


def ds(pal):
    a = Art(208, 218, pal)
    a.shell(0, 0, 208, 106, (5, 5, 2, 2)); a.shell(0, 112, 208, 106, (2, 2, 7, 7))
    a.hinge(102, 13, ((2, 52), (55, 98), (154, 52))); a.rect(103, 107, 2, 3, "hole")
    a.screen(50, 13, 108, 81, 4); a.screen(50, 125, 108, 81, 5)
    a.speaker(24, 54); a.speaker(183, 54); a.studs((24, 183), (13, 91))
    a.dpad(23, 140, 13); a.face(184, 140, 10, 5)
    a.stick(23, 179, 14, 9); a.stick(184, 179, 14, 9)
    for x in (15, 31, 176, 192):
        a.button(x, 205, 4)
    a.stripes(193, 199)
    return a


def sp(pal):
    a = Art(114, 219, pal)
    a.shell(0, 0, 114, 105, (7, 7, 3, 3)); a.shell(0, 114, 114, 105, (3, 3, 8, 8))
    a.hinge(103, 14, ((1, 54), (54, 42), (95, 18)))
    a.screen(6, 18, 102, 68, 4)
    for x in (10, 103):
        a.disc(x, 6, 3, "shade"); a.disc(x, 6, 2, "light"); a.put(x, 6, "soft"); a.disc(x, 96, 1, "soft")
    a.button(57, 131, 4)
    for x in (28, 85):                      # the two wells
        a.disc(x, 156, 21, "shade"); a.disc(x, 156, 20, "light", 1); a.disc(x, 156, 20, "body")
    a.dpad(28, 156, 14); a.face(85, 156, 11, 5, RED, RED, RED, RED)
    for y in (176, 182, 188, 194):
        for x in (47, 53, 59, 65):
            a.rect(x, y, 2, 1, "hole")
    a.stick(24, 198, 15, 10, floor="shade"); a.stick(89, 198, 15, 10, floor="shade")
    a.button(50, 208, 3); a.button(64, 208, 3)
    a.stripes(130, 137)
    return a


RAINBOW = ("FF6B6B", "FFA94D", "FFE066", "8CE99A", "66D9E8", "74A9FF", "B197FC", "F783D0")


def h40(pal):
    a = Art(204, 104, pal)
    for x, r in ((10, (16, 3, 3, 3)), (161, (3, 16, 3, 3))):                    # the shoulder buttons, behind
        a.shell(x, 0, 33, 24, r)
        for j in range(24):
            for i in range(x, x + 33):
                if a.g[j][i]:
                    a.put(i, j, "blight" if a.g[j][i] == a.c["light"] else "deep" if a.g[j][i] == a.c["deep"] else "btn")
    a.shell(0, 4, 204, 100, (38, 38, 40, 40))
    a.screen(48, 13, 108, 81, 1, False)
    a.dpad(23, 34, 13); a.face(180, 34, 10, 5, INK, INK, PLUM, PLUM)
    a.stick(28, 68, 13, 7, RAINBOW); a.stick(175, 68, 13, 7, RAINBOW)
    a.button(37, 91, 3); a.pill(165, 91); a.pill(177, 91)
    return a


CONSOLES = {
    "rg-ds-plus-blue": (ds_plus, "plus-blue"), "rg-ds-plus-pink": (ds_plus, "plus-pink"), "rg-ds-white": (ds, "white"),
    "rg-ds-cyan": (ds, "cyan"), "rg34xxsp": (sp, "yellow"), "rg40xxh": (h40, "cream"),
}

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    for name, (make, pal) in CONSOLES.items():
        a = make(pal)
        with open("%s/%s-blank.png" % (out, name), "wb") as f:
            f.write(a.png())
        print(name, (a.w * K, a.h * K), a.screens)
