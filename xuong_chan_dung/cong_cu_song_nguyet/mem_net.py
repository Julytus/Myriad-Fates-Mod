# Làm nét vẽ sắc của người, đồ vật mềm và thô bằng nét nền (Julytus chê hai tranh người tuyết 26/12/2026): python cong_cu_song_nguyet/mem_net.py <vào> <ra> <mức 1-3> <vùng x1,y1,x2,y2,...> [vùng ...]   vùng là đa giác, toạ độ theo ảnh 1600x1000
# tranh người tuyết: mức 1.7; nt_a "170,735,400,735,400,950,170,950" "760,690,860,690,1000,560,990,420,1060,370,1150,390,1290,780,1440,890,1400,950,760,950"; nt_b "630,690,960,690,1020,780,1020,945,630,945"
# bát mì: mức 1.3; bm_a "280,960,400,420,560,370,760,310,900,310,1000,440,1130,340,1260,340,1460,860,1440,960"
# thả đèn, sao băng: mức 1; hn_a "830,740,870,440,930,260,1060,260,1130,560,1210,740"; du_a "370,750,420,560,510,370,590,370,700,650,710,750" "930,730,1060,550,1090,440,1170,440,1220,620,1350,780,1290,830,1080,820"
# vá áo: mức 1.1; dk_a "460,1000,470,760,640,560,660,300,860,290,900,440,950,380,1000,330,1130,330,1200,520,1250,740,1290,900,1290,1000"
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
vao, ra, muc = sys.argv[1], sys.argv[2], float(sys.argv[3]); a = Image.open(vao).convert("L"); w, h = a.size; k = w / 1600; r = np.random.default_rng(7)
def nhieu(o): n = Image.fromarray((r.random((h // o + 2, w // o + 2)) * 255).astype("uint8")).resize((w, h), Image.BICUBIC); return np.asarray(n, float) / 127.5 - 1
m = Image.new("L", a.size, 0); d = ImageDraw.Draw(m)
for v in sys.argv[4:]: t = [float(x) * k for x in v.split(",")]; d.polygon(list(zip(t[::2], t[1::2])), fill=255)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(14 * k)), float) / 255
# nét to ra (lấy điểm tối nhất quanh đó), mép lượn theo nhiễu, rồi nhòe
b = np.asarray(Image.blend(a, a.filter(ImageFilter.MinFilter(5)), .55), float); y, x = np.mgrid[0:h, 0:w]; s = 1.7 * muc
b = b[(y + nhieu(7) * s).round().astype(int).clip(0, h - 1), (x + nhieu(7) * s).round().astype(int).clip(0, w - 1)]
b = np.asarray(Image.fromarray(b.astype("uint8")).filter(ImageFilter.GaussianBlur(1.6 * muc)), float)
toi = (120 - b).clip(0) / 120; b = b + toi * (14 * muc + 10 * nhieu(9)) # mực loãng, chỗ đậm chỗ nhạt
goc = np.asarray(a, float); vai = goc - np.asarray(a.filter(ImageFilter.GaussianBlur(5)), float); b += vai * (abs(vai) < 9) * .8 # trả lại vân giấy
Image.fromarray((goc * (1 - m) + b * m).clip(0, 255).astype("uint8")).convert("RGB").save(ra)
