// Tông của truyện, hoặc tông riêng của Khuynh Thành, bị diệt: người của truyện sống sót và dời sang nơi khác để truyện chạy tiếp (Julytus chốt 30/12/2026).
// Chỗ mới: tông còn đứng, gần nhất, đi tới được, đã mở mây; cùng phe thì hơn. Không còn tông nào thì tới thành trấn gần nhất. Người chơi tự tay giết ai thì người ấy vẫn mất.
import { conDung, duLieu, giuThongBao, tongTruyen, tt } from './chung.js';
import { tachNguoi } from './tach.js';

const LANG = ['thanh', 'tran', 'kinh_do'];
/** Nơi gần slot nhất để ở, trừ những nơi trong tranh. */
function noiMoi(ctx, slot, tranh) {
  const F = tt.src['core/world/faction'], w = ctx.world, loai = (s) => w.info(s.id).diaDanh?.loai, thu = (f) => { try { return f(); } catch { return undefined; } };
  const phe = thu(() => F.allianceBloc(ctx, slot)), xa = (s) => thu(() => w.distance(slot, s.id)) ?? 1e9;
  const ds = w.slots.filter((s) => s.id !== slot && !s.an && !tranh.includes(s.id)), tong = ds.filter((s) => loai(s) === 'tong_mon' && F.sectInfo(ctx, s.id)?.home === s.id && conDung(ctx, s.id)), nha = tong.length ? tong : ds.filter((s) => LANG.includes(loai(s)));
  const diem = (s) => (thu(() => w.cachNuoc(slot, s.id)) ? 4 : 0) + (thu(() => tt.src['core/world/suong'].slotDaMo(ctx, s.id)) ? 0 : 2) + (tong.length && thu(() => F.allianceBloc(ctx, s.id)) !== phe ? 1 : 0); // tới được quan trọng hơn cùng phe
  return nha.map((s) => [diem(s), xa(s), s.id]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]?.[2];
}
/** Người đã gặp Tuyết Dao rồi mới cần dời: chưa gặp thì vào tông mới là hanhGap đưa cô theo. */
const matTong = (ctx) => !conDung(ctx, tongTruyen(ctx.run)), matKt = (ctx) => { const n = ctx.run.npc[duLieu(ctx.run).kt]; return !!n?.song && !conDung(ctx, n.que); };
export const canDoi = (ctx) => { const r = ctx?.run; return !!r && !r.active && !r.tran && !r.ketThuc && duLieu(r)?.xong?.['1.1'] !== undefined && (matTong(ctx) || matKt(ctx)); };
export function hanhDoi(ctx, a, h) {
  const r = ctx.run; if (!canDoi(ctx)) return giuThongBao(ctx, a);
  const d = JSON.parse(JSON.stringify(h.data())), hen = [d.noi, d.thanh].filter(Boolean), cu = tongTruyen(r), kt = r.npc[d.kt]; // nơi hẹn giữ nguyên, nên đừng dời nhà tới đúng chỗ ấy
  if (matTong(ctx)) {
    const toi = noiMoi(ctx, cu, [...hen, kt?.que]); if (!toi) return giuThongBao(ctx, a);
    for (const k of ['td', 'mo']) if (r.npc[d[k]]) tachNguoi(ctx, d[k], toi);
    d.tong = toi; d.doi = 1; /* chờ cảnh DT */ if (kt?.trip?.to === cu) kt.trip.to = toi; h.setData(d); // Khuynh Thành đang ở nhờ thì đi theo
  }
  if (matKt(ctx)) { const que = noiMoi(ctx, kt.que, [...hen, d.tong ?? cu]); if (que) tachNguoi(ctx, d.kt, que); }
  return giuThongBao(ctx, a);
}
