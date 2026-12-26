"""Bỏ dấu sao của Gemini ở ảnh tải về cỡ 2560x1600 (tâm 2448,1488): dấu là lớp trắng mờ, tính ngược ra màu gốc nên giữ nguyên nét bên dưới. python cong_cu_song_nguyet/xoa_sao_lon.py <vào> <ra> [<vào> <ra> ...]
Khuôn độ mờ sao_lon.png đo một lần bằng --do <ảnh nền phẳng> ... (ảnh 16 bit)."""
import os, sys, numpy as np
from PIL import Image, ImageFilter
sys.stdout.reconfigure(encoding="utf-8"); K = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sao_lon.png"); X, Y, R = 2448, 1488, 64
def o_sao(p): return np.asarray(Image.open(p).convert("RGB"), float)
if sys.argv[1] == "--do":
    ds = []; q = np.arange(-R, R) + .5; u, v = np.meshgrid(q, q); xa = (np.abs(u / 60) ** .68 + np.abs(v / 60) ** .68) > 1  # ngoài sao
    for p in sys.argv[2:]:
        g = o_sao(p)[Y - R:Y + R, X - R:X + R].mean(2); A = np.stack([np.ones_like(u), u, v, u * v, u * u, v * v], -1).astype(float); c = np.linalg.lstsq(A[xa], g[xa], rcond=None)[0]; b = A @ c  # nền: mặt cong khớp phần ngoài sao
        ds.append((g - b) / (255 - b))
    m = np.mean(ds, 0); m = np.mean([m, m[::-1], m[:, ::-1], m[::-1, ::-1], m.T, m.T[::-1], m.T[:, ::-1], m.T[::-1, ::-1]], 0); m[xa] = 0  # sao đối xứng: gộp tám phía cho hết nhiễu vân giấy
    print("độ mờ giữa sao", round(float(m[R - 6:R + 6, R - 6:R + 6].mean()), 3)); Image.fromarray((m.clip(0, 1) * 65535).astype("uint16")).save(K); sys.exit()
a = (np.asarray(Image.open(K), float) / 65535)[..., None]
for p, ra in zip(sys.argv[1::2], sys.argv[2::2]):
    im = o_sao(p); assert im.shape[:2] == (1600, 2560), f"{p}: không phải cỡ 2560x1600"; k = im[Y - R:Y + R, X - R:X + R]; im[Y - R:Y + R, X - R:X + R] = ((k - 255 * a) / (1 - a)).clip(0, 255); Image.fromarray(im.round().astype("uint8")).save(ra)
