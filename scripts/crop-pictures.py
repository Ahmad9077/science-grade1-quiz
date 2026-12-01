"""Crop the book's pictures for the third test («الحواس الخمس» and food, book part two pages 32–67).
Coordinates are on 100-dpi page renders; pages are rendered at 200 dpi, so every number is
doubled. Book pages are PDF pages of «العلوم» (elibrary book 3655, PDF page = printed + 71):
`p-NNN.png`. Pictures from the Ministry's question bank (العلوم، الصف الأول، 2026-2027) are
`b-NN.png` (bank page numbers).

Usage: python3 scripts/crop-pictures.py <folder of 200-dpi renders> public/pics"""
import sys, os
from PIL import Image
HI = sys.argv[1]; OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
CROPS = {
  # كيف نرى الأشياء؟ (pages 36–37)
  'eye': (107, 92, 95, 245, 205),
  'eye-sun': (107, 608, 668, 742, 800), 'eye-rub': (107, 80, 668, 212, 800),
  'eye-screen': (107, 80, 820, 212, 950), 'eye-tablet': (107, 608, 822, 742, 948),
  'eye-sunglasses': (108, 110, 163, 208, 275), 'eye-far-tv': (108, 108, 303, 218, 408), 'eye-wash': (108, 113, 438, 218, 555),
  # كيف نسمع الأصوات؟ (pages 40–41)
  'ear': (111, 595, 88, 745, 205),
  'ear-loud': (111, 120, 857, 262, 985), 'ear-cotton': (111, 355, 857, 495, 985), 'ear-headphones': (111, 592, 857, 725, 985),
  'ear-bird': (112, 103, 360, 245, 555), 'ear-tissue': (112, 348, 360, 495, 555), 'ear-low': (112, 597, 360, 745, 555),
  # كيف تساعدنا حاسة الشم؟ (pages 44–45)
  'nose': (115, 100, 92, 250, 200),
  'nose-dirty': (115, 110, 670, 228, 845), 'nose-dust': (115, 268, 670, 385, 845), 'nose-spray': (115, 425, 670, 542, 845),
  'nose-tissue': (116, 248, 158, 405, 370),
  'nose-wash': (116, 248, 372, 405, 583), 'nose-mask': (116, 408, 372, 568, 583),
  # كيف نكتشف الأشياء بحاسة اللمس؟ (pages 48–49)
  'hand': (119, 585, 85, 756, 208),
  'hand-hot': (120, 113, 150, 290, 405), 'hand-sharp': (120, 320, 150, 497, 405), 'hand-chemicals': (120, 527, 150, 703, 405),
  'hand-mitts': (120, 120, 628, 285, 895),
  # كيف نعرف طعم الأشياء؟ (pages 53–54)
  'tongue': (124, 560, 482, 698, 562),
  'tongue-cleaners': (125, 103, 175, 292, 410), 'tongue-scissors': (125, 318, 175, 507, 410),
  'tongue-hot': (125, 545, 192, 712, 402), 'tongue-mild': (125, 530, 668, 712, 885),
  # ماذا نأكل؟ (page 60)
  'kid-running': (131, 225, 620, 372, 772), 'kid-sick': (131, 455, 615, 637, 768),
  'kid-tired': (131, 222, 812, 352, 958), 'kid-happy': (131, 492, 812, 628, 968),
  # ما الأطعمة الصالحة للأكل؟ (page 62)
  'food-spoiled': (133, 210, 127, 360, 268), 'food-fresh': (133, 432, 165, 582, 313),
  'food-expired': (133, 80, 287, 230, 436), 'food-preserved': (133, 552, 337, 703, 493),
  'sick-nausea': (133, 145, 642, 285, 773), 'sick-stomach': (133, 355, 628, 495, 778),
  'sick-appetite': (133, 565, 632, 715, 782),
  # The question bank's drawings
  'body-boy': ('b-39', 330, 218, 585, 528),
  'bad-banana': ('b-41', 125, 500, 228, 578), 'bad-cheese': ('b-41', 600, 535, 695, 632), 'bad-apple': ('b-41', 450, 590, 535, 662),
  'ok-milk': ('b-41', 288, 468, 378, 583), 'ok-eggs': ('b-41', 148, 612, 225, 675),
  'ok-chicken': ('b-41', 278, 602, 407, 672),
}
MAX = 640
RINGED = {'eye', 'ear', 'nose', 'hand'}
for name, (page, x0, y0, x1, y1) in CROPS.items():
    src = os.path.join(HI, f'{page}.png' if isinstance(page, str) else f'p-{page:03d}.png')
    im = Image.open(src).convert('RGB')
    c = im.crop((x0 * 2, y0 * 2, x1 * 2, y1 * 2))
    if name in RINGED:
        # The book circles each sense organ in a red ellipse along the crop's edge: the edge zone
        # is painted white, and only red ring pixels a little further in (never the organ itself).
        px = c.load(); w, h = c.size
        for y in range(h):
            for x in range(w):
                d = ((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2
                r, g, b = px[x, y]
                if d > 0.93 or (d > 0.7 and r > 170 and r - g > 90 and r - b > 90):
                    px[x, y] = (255, 255, 255)
    if name == 'tongue':
        # A tip of the red ring reaches the bottom-left corner.
        px = c.load(); w, h = c.size
        for y in range(int(h * 0.75), h):
            for x in range(int(w * 0.2)):
                r, g, b = px[x, y]
                if r > 150 and r - g > 70:
                    px[x, y] = (255, 255, 255)
    if max(c.size) > MAX:
        c.thumbnail((MAX, MAX), Image.LANCZOS)
    c.save(os.path.join(OUT, f'{name}.jpg'), quality=84, optimize=True, progressive=True)
print(len(CROPS), 'pictures')
