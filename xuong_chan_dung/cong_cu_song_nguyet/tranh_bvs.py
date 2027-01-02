"""Dựng tranh mạch Ba viên sỏi (truyen/ba_vien_soi.js) từ tranh ChatGPT ở cot_truyen/nguon/gpt/, cùng tông tranh_kn.py. python cong_cu_song_nguyet/tranh_bvs.py [tên ...]   không ghi tên: mọi tranh tệp truyện đang dùng"""
import os, re, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def lam(t):
    g = ImageOps.fit(Image.open(f"cot_truyen/nguon/gpt/{t}.png").convert("L"), (1120, 700), Image.LANCZOS)
    a = Image.merge("RGB", [g, g.point(lambda v: round(v * .975)), g.point(lambda v: round(v * .95))]); a.save(f"cot_truyen/tranh/{t}.png"); f = f"mods/song_nguyet/tranh/{t}.webp"; a.save(f, quality=82, method=6); return t, os.path.getsize(f)
ds = sys.argv[1:] or list(dict.fromkeys(re.findall(r"tranh: '(\w+)'", open("mods/song_nguyet/truyen/ba_vien_soi.js", encoding="utf8").read())))
with ThreadPoolExecutor(4) as ex: kq = list(ex.map(lam, ds))
print(len(kq), "tranh,", round(sum(c for _, c in kq) / 2**20, 2), "MB")
