"""Dựng tranh các cảnh của Khuynh Thành ở chương 5 từ QCBH: Hội đèn (hd), Đấu giá (dg), Chén trà còn ấm (ct); và của Tuyết Dao: Đêm cửa mở (dc), Hai bước (td6). Chuyển xám cùng tông tranh_ll.py. kt6 ở tranh_kt.py. python cong_cu_song_nguyet/tranh_c5.py"""
import glob, os
import numpy as np
from PIL import Image, ImageOps
G = os.path.expanduser("~/Pictures/QCBH_TatCa/1_AnhGoc/texture/fortuitous/")
BO = {"hd_a": "tianshangyanhua", "hd_b": "huahaoyueyuan", "hd_c": "jinhua-muou-muzhihua26", "dg_a": "chengzhen", "dg_b": "fuxiadanwan", "dg_c": "jiufengzi2", "dg_d": "jinhua-xuenv-xuezhihua49", "ct_a": "jinhua-muou-muzhihua48", "ct_b": "jinhua-xuenv-xuezhihua44", "ct_c": "jinhua-shuxian-shuzhihua16", "dc_b": "jinhua-xuenv-xuezhihua31", "dc_c": "cot_truyen/nguon/gemini/dc_c_sach.png", "dc_d": "jinhua-xuenv-xuezhihua12", "td6b": "shaonvwujian1"}
CAT = {"ct_a": (.33, .24, .98, .93), "dc_d": (.38, .3, .985, .95)}  # ct_a: bỏ con thỏ bông ở góc trái; dc_d: lại gần người đứng ở cửa
for ten, goc in BO.items():  # goc có dấu / là ảnh Gemini đã xóa dấu sao (xoa_sao.py): không cắt viền
    rieng = "/" in goc; a = Image.open(goc if rieng else glob.glob(f"{G}{goc}_*.png")[0]).convert("RGBA"); n = Image.new("RGBA", a.size, "black"); n.alpha_composite(a); g = n.convert("L"); w, h = g.size
    x = CAT.get(ten); g = g.crop((int(w * x[0]), int(h * x[1]), int(w * x[2]), int(h * x[3])) if x else (0, 0, w, h) if rieng else (14, 14, w - 14, h - 14))
    g = ImageOps.fit(g, (1120, 700), Image.LANCZOS); a = Image.merge("RGB", [g, g.point(lambda v: round(v * .975)), g.point(lambda v: round(v * .95))])
    if ten == "dc_c":  # giữ ánh xanh của miếng ngọc, còn lại chuyển xám
        m = np.asarray(ImageOps.fit(n.convert("RGB"), (1120, 700), Image.LANCZOS), float); xanh = np.clip((m[..., 1] - m[..., 0] - 3) / 12, 0, 1)[..., None]
        a = Image.fromarray((np.asarray(a, float) * (1 - xanh) + m * xanh).round().astype("uint8"))
    a.save(f"cot_truyen/tranh/{ten}.png"); a.save(f"mods/song_nguyet/tranh/{ten}.webp", quality=82, method=6); print(ten, os.path.getsize(f"mods/song_nguyet/tranh/{ten}.webp"))
