// Ba người của truyện chỉ sống trong cốt truyện (Julytus chốt 30/12/2026): game không kéo họ vào ghế tông môn, lập phái, kết giao, bí cảnh, bảng thiên kiêu; không hiện trong danh sách người ở nơi chốn.
// Dùng cờ story có sẵn của game (nhân vật của một mạch truyện: không tự tu luyện, không già chết, không bị chọn vào chuyện NPC khác). Tu vi vẫn do mucTuVi (hanh_dong.js) lái, chỗ đứng vẫn là que / trip nên truyện gặp được như cũ.
import { aiCua, duLieu, giuThongBao, tt } from './chung.js';

const BA = ['td', 'mo', 'kt'], GHE = 'song_nguyet'; // GHE: ghế giả, không thuộc tông nào. Cờ story không chặn được việc game bốc người không có ghế ra lập phái hay dựng lại tông, mà người đã có ghế thì game bỏ qua
const roi = (n) => n.story && n.seat === GHE && !n.theLuc && !n.factionRank;
const trenBang = (r) => { const d = duLieu(r); return !!d?.truyen && !!r.thienKieuBang?.ds?.some((x) => BA.some((k) => d[k] === x.id)); };
/** Bảng thiên kiêu năm năm một kỳ: rút tên ngay lúc lập bảng, trước khi game đăng tin. Trên bảng chỉ có người của truyện thì để hanhTach rút sau, vì game đọc thẳng dòng đầu của bảng. */
export function chanBang() {
  tt.core['character/named_characters'].prodigyRankingHooks.push((ctx, moi) => {
    const ds = ctx.run.thienKieuBang?.ds, cua = (id) => BA.includes(aiCua(id)); if (!ds || !ds.some((x) => !cua(x.id))) return;
    for (const m of [ds, moi]) for (let i = m.length - 1; i >= 0; i--) if (cua(m[i].id ?? m[i])) m.splice(i, 1);
  });
}
/** Đưa một người ra khỏi thế lực, ở yên tại slot. Trả ghế bằng hàm của game nên tông tự tuyển người khác, không có tin phản bội. */
export function tachNguoi(ctx, id, slot) {
  const n = ctx.run.npc[id]; if (n.theLuc) tt.src['core/world/faction'].expelMember(ctx, id, { silent: true, leave: true });
  delete n.factionRank; n.seat = GHE; n.story = true; n.que = n.home = slot; n.noiGap ??= slot;
}
/** Kiếp có từ trước bản này, hoặc một đường nào đó của game lại kéo họ vào. Đang giữa sự kiện hay trận thì chờ xong. */
export const canTach = (r) => !!r && !r.active && !r.tran && !r.ketThuc && !!duLieu(r)?.truyen && (trenBang(r) || BA.some((k) => { const n = r.npc[duLieu(r)[k]]; return n?.song && !roi(n); }));
export function hanhTach(ctx, a) {
  const r = ctx.run; if (!canTach(r)) return giuThongBao(ctx, a);
  for (const k of BA) { const id = duLieu(r)[k], n = r.npc[id]; if (n?.song && !roi(n)) tachNguoi(ctx, id, n.que); }
  if (trenBang(r)) r.thienKieuBang.ds = r.thienKieuBang.ds.filter((x) => !BA.includes(aiCua(x.id)));
  return giuThongBao(ctx, a);
}
