"""Dựng tranh các cảnh kỉ niệm (truyen/ki_niem.js) từ QCBH, cùng tông tranh_ll.py. python cong_cu_song_nguyet/tranh_kn.py [tên ...]"""
import glob, os, sys
import numpy as np
from PIL import Image, ImageOps
G = os.path.expanduser("~/Pictures/QCBH_TatCa/1_AnhGoc/texture/fortuitous/")
# tên: (tranh gốc, khung cắt theo tỉ lệ hoặc None)
BO = {"cd_a": ("jinhua-shuxian-shuzhihua26", None)}
# vẽ bằng Gemini theo cot_truyen/prompt_ki_niem.md và prompt_4_ki_niem.md, đã xóa dấu sao (xoa_sao_lon.py): nguon/gemini/<tên>_sach.png. nt_a, nt_b còn làm mềm nét bằng mem_net.py
BO |= {t: (f"cot_truyen/nguon/gemini/{t}_sach.png", None) for t in ("xn_a", "xn_b", "tb_a", "cd_b", "nt_a", "nt_b", "td6a", "bk_a", "th_a", "dk_a", "dk_b", "nc_a", "hn_a", "hn_b", "du_a", "cau_a", "cau_b", "cau_c", "dieu_a", "dieu_b", "quan_a", "quan_b", "dan_a", "dan_b", "dan_c")}
# ghé thăm bất ngờ (truyen/tham_hoi.js), prompt ở cot_truyen/prompt_ghe_tham.md; ba tranh chibi (gt_td_hoi2, gt_kt_ve, gt_td_ghen2) làm mềm nét mức 1.2
BO |= {t: (f"cot_truyen/nguon/gemini/{t}_sach.png", None) for t in ("gt_td_hoi", "gt_td_hoi2", "gt_kt_hoi", "gt_td_thu", "gt_kt_thu", "gt_td_ve", "gt_kt_ve", "gt_kt_ve2", "gt_td_ghen", "gt_td_ghen2", "gt_kt_ghen", "gt_kt_ghen2")}
def du_b():  # miếng ngọc của dc_c, ban đêm, ngọc tối đi: lấy từ tranh dc_c đã dựng (tranh_c5.py)
    a = np.asarray(Image.open("cot_truyen/tranh/dc_c.png").convert("RGB"), float); y, x = np.mgrid[0:700, 0:1120]; d = np.hypot((x - 568) / 1.0, (y - 548) / 1.25)
    quang = np.clip(1 - d / 230, 0, 1)[..., None]; ngoc = np.clip((38 - d) / 9, 0, 1)[..., None]; dem = a * .5 + a * .1 * quang
    xam = a.mean(2, keepdims=True) * np.array([.36, .46, .40]); a = Image.fromarray((dem * (1 - ngoc) + xam * ngoc).clip(0, 255).astype("uint8")); a.save("cot_truyen/tranh/du_b.png"); a.save("mods/song_nguyet/tranh/du_b.webp", quality=82, method=6)
# miếng ngọc và ấm trà (Julytus duyệt 26/12/2026): <tên>_xong.png đã cắt, làm mềm nét, đổi tông và tô ngọc, chỉ chép sang
XONG = ("mn_a", "at_a", "at_b", "at_c")
for t in [t for t in XONG if t in sys.argv or len(sys.argv) < 2]: a = Image.open(f"cot_truyen/nguon/gemini/{t}_xong.png"); a.save(f"cot_truyen/tranh/{t}.png"); a.save(f"mods/song_nguyet/tranh/{t}.webp", quality=82, method=6); print(t)
if "du_b" in sys.argv or len(sys.argv) < 2: du_b()
for ten in [t for t in sys.argv[1:] if t != "du_b" and t not in XONG] if len(sys.argv) > 1 else BO:
    goc, x = BO[ten]; rieng = "/" in goc; a = Image.open(goc if rieng else glob.glob(f"{G}{goc}_*.png")[0]).convert("RGBA"); n = Image.new("RGBA", a.size, "black"); n.alpha_composite(a); g = n.convert("L"); w, h = g.size
    g = ImageOps.fit(g.crop((int(w * x[0]), int(h * x[1]), int(w * x[2]), int(h * x[3])) if x else (0, 0, w, h) if rieng else (14, 14, w - 14, h - 14)), (1120, 700), Image.LANCZOS)
    a = Image.merge("RGB", [g, g.point(lambda v: round(v * .975)), g.point(lambda v: round(v * .95))]); a.save(f"cot_truyen/tranh/{ten}.png"); a.save(f"mods/song_nguyet/tranh/{ten}.webp", quality=82, method=6); print(ten, os.path.getsize(f"mods/song_nguyet/tranh/{ten}.webp"))
