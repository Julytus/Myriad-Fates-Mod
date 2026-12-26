// Xóa hai người của bản beta 0.2 (Hàn Nguyệt Sương, Thư Nguyệt Dao) khỏi kiếp cũ (Julytus dặn 26/12/2026). Kiếp ấy sau đó gặp Mộ Tuyết Dao như kiếp mới.
// Kiếp beta ghi: { suong: id, dao: id, da, luot, que }. Người nào còn bị chỗ khác trong kiếp nhắc tới (nhiệm vụ đang nhận, ghế trong tông, người nhà...) thì chưa xóa, ghi vào bo rồi thử lại sau.
import { duLieu, giuThongBao, kiep, tt } from './chung.js';
import { goQuanHe } from './duyen.js';

const dsCu = (d) => [d?.suong, d?.dao, ...(d?.bo ?? [])].filter(Boolean);
export const canBo = (r = kiep()) => !!r && !r.active && !r.tran && !r.ketThuc && dsCu(duLieu(r)).length > 0;
export function hanhBo(ctx, a, h) {
  const r = ctx.run; if (!canBo(r)) return giuThongBao(ctx, a);
  const { suong, dao, bo, da, luot, que, ...con } = JSON.parse(JSON.stringify(h.data())), sot = [];
  for (const id of dsCu({ suong, dao, bo })) {
    if (!r.npc[id]) continue; goQuanHe(ctx, id); if (r.npc[id].theLuc) tt.src['core/world/faction'].expelMember(ctx, id, { silent: true, leave: true }); // trả ghế trong tông, tông tự tuyển người khác
    for (const n of Object.values(r.npc)) if (n.bonds) n.bonds = n.bonds.filter((b) => b.id !== id);
    if (tt.src['core/character/npc_life'].protectedIds(r).has(id)) /* hàm của game: những người mà game cũng không dọn */ sot.push(id); else delete r.npc[id];
  }
  h.setData(sot.length ? { ...con, bo: sot } : con); return giuThongBao(ctx, a);
}
