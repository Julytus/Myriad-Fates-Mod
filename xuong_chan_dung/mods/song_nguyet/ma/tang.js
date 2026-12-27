// Quà của Khuynh Thành. Công pháp lúc chia tay (CT): chọn một tâm pháp CÓ SẴN của game hợp với người chơi rồi bỏ vào túi. Không tạo món mới, không sửa số: làm vậy thì Tỉ thí bị khóa.
import { tt } from './chung.js';

const HIEM = /^(chi_|rieng|di_bao)/; // món riêng của bí cảnh, dị bảo: không tặng
/** Tâm pháp luyện được ngay ở cảnh giới đang có, đúng linh căn, chưa có, không phải tà công khi theo chính đạo; ưu tiên phẩm cao, rồi hợp phái đang theo. Không còn món nào thì nới dần. */
export function chonCongPhap(ctx, h) {
  const p = ctx.run.nhanVat, S = tt.src, ta = p.path === 'ta', he = new Set(p.linhCan?.he ?? []), phai = new Set(S['core/character/playerSchool'].playerSchools(ctx).all);
  const cua = (x) => S['core/encounter/encounter'].phaiCuaVat(ctx, x), co = (id) => S['core/character/heirloom'].playerHolds(ctx.run, id) || S['core/progress/tong_mon'].coManh(ctx, id);
  const ds = [...ctx.content.items.values()].filter((x) => x.loai === 'cong_phap' && !x.chieu && !x.thuoc && !x.id.includes('~') && !(x.tag ?? []).some((t) => HIEM.test(t)) && (ta || !S['core/character/evilSchool'].evilSchoolOf(x)) && !co(x.id));
  const dung = (x) => x.he?.length && x.he.every((e) => he.has(e)), diem = (x) => { const c = cua(x); return x.pham_cap * 100 + (c.some((k) => phai.has(k)) ? 30 : c.length || x.tag?.length ? 0 : 20) + (x.he.includes('vo_sac') ? 0 : 5); };
  for (let cg = Math.min(p.canhGioi, 5); cg >= 0; cg--) for (const vua of [dung, (x) => x.he?.includes('vo_sac'), (x) => x.he?.some((e) => he.has(e))]) {
    const nhom = ds.filter((x) => x.canh_gioi === cg && vua(x)); if (!nhom.length) continue;
    const cao = Math.max(...nhom.map(diem)), nhat = nhom.filter((x) => diem(x) === cao); return nhat[Math.floor(h.random() * nhat.length)].id;
  }
  return undefined;
}
/** Bỏ vào túi như mọi món nhặt được; túi đầy thì game để vào chỗ chờ cất. */
export const boVaoTui = (ctx, id) => tt.src['core/character/tui_do'].nhanVaoTui(ctx, id, 1, 'mod');
export const tenVat = (id) => tt.game.env.content.items.get(id)?.ten;

/** Quà giúp tu luyện (Julytus chốt 27/12/2026), theo cảnh giới người chơi lúc nhận. Toàn món có sẵn của game. Khóa: chữ ghi ở qua của sự kiện. */
const PHAN_TU_VI = 0.18, THANH_TAM = 'item.thanh_tam_dan', DOT_PHA = { 1: 'item.truc_co_dan', 2: 'item.ket_kim_dan', 3: 'item.duong_anh_dan', 4: 'item.ngo_dao_tra' };
const danTuVi = (cg) => (cg < 4 ? 'item.bang_phach_dan' : 'item.han_tuy_dan');
const TRI_THUONG = ['item.hoi_xuan_dan', 'item.sinh_co_dan', 'item.hoan_hon_dan', 'item.tai_tao_dan', 'item.van_sinh_dan'];
const QUA = {
  tu_vi: (ctx) => { // 18% một tiểu cảnh giới. Đang kẹt ở đỉnh, cộng không vào thì đổi thành đan giúp đột phá
    const p = ctx.run.nhanVat, xem = () => [p.canhGioi, p.tieuCanhGioi, p.tuVi, p.binhCanh ?? 0].join(), truoc = xem();
    if (p.canhGioi > 0) tt.src['core/character/character'].addTuVi(ctx, Math.round(PHAN_TU_VI * tt.src['core/kernel/realms'].tuViCan(p.canhGioi, p.tieuCanhGioi ?? 0)));
    return xem() === truoc ? THANH_TAM : 'tu_vi';
  },
  linh_thach: (ctx) => { const S = tt.src, n = S['core/kernel/realms'].linhThachBac(ctx.run.nhanVat.canhGioi, 4); S['core/kernel/effects'].addStones(ctx, n); return n; }, // bằng số game hay thưởng ở cảnh giới ấy
  tri_thuong: (ctx) => TRI_THUONG[Math.min(ctx.run.nhanVat.canhGioi, TRI_THUONG.length - 1)], // đan thấp quá so với tu vi thì game không cho lành
  doi_lai: (ctx) => { const S = tt.src, n = S['core/kernel/realms'].linhThachBac(ctx.run.nhanVat.canhGioi, 2); S['core/kernel/effects'].addStones(ctx, n); return n; },
  dan: (ctx) => danTuVi(ctx.run.nhanVat.canhGioi),
  dot_pha: (ctx) => DOT_PHA[ctx.run.nhanVat.canhGioi] ?? danTuVi(ctx.run.nhanVat.canhGioi),
};
/** Trao một món. Trả 'tu_vi', số linh thạch, mã món đã vào túi, hoặc '' khi không trao được (đã ghi thì không trao lại, khỏi nhắc mãi). */
export function traoQua(ctx, loai) {
  try { const id = QUA[loai](ctx); if (typeof id === 'string' && id !== 'tu_vi') { if (!ctx.content.items.has(id)) throw new Error(`game không còn món ${id}`); boVaoTui(ctx, id); } return id; } catch (e) { console.warn('[song_nguyet] không tặng được quà', loai, e); return ''; }
}
