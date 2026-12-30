// Tay cầm dùng chung: game (tt), mod, kiếp đang chơi, người của mod. main.js gọi ganGame ở pha boot; các tệp khác chỉ đọc tt và mod.
import { NGUOI } from '../truyen/nhan_vat.js';
import { TRUYEN } from '../truyen/index.js';
import { EN } from '../truyen/tieng_anh.js';

export const ID = 'song_nguyet';
export let tt, mod;
export const ganGame = (a, b) => { tt = a; mod = b; };
export const el = (ten, them, ...con) => { const e = Object.assign(document.createElement(ten), them); e.append(...con); return e; };
/** Câu theo tiếng của game: tiếng Việt là câu gốc, mọi tiếng khác dùng tiếng Anh (truyen/tieng_anh.js). Game ghi tiếng vào <html lang> và tải lại trang khi đổi. */
export const tiengViet = () => /^vi\b/i.test(document.documentElement.lang || 'vi');
export const dich = (cau, bien) => { const x = tiengViet() ? cau : EN[cau] ?? cau; return bien ? x.replace(/\{(\w+)\}/g, (m, k) => bien[k] ?? m) : x; };
/** Tên người như game đang hiện: bản tiếng Anh viết tên kiểu bính âm. */
export const tenHien = (n) => { try { return tt.src['core/character/person_name'].personName(n); } catch { return n?.ten; } };
export const kiep = () => { try { return tt.state()?.run; } catch { return undefined; } }; // trước pha ready game chưa cho hỏi
export const duLieu = (r = kiep()) => r?.modData?.[ID];
export const nguoi = (ai, r = kiep()) => { const id = duLieu(r)?.[ai], n = id && r.npc[id]; return n?.song ? n : undefined; };
export const aiCua = (id) => { const d = duLieu(); return d && Object.keys(NGUOI).find((k) => d[k] === id); };
/** Tông của cốt truyện: tông của Tuyết Dao, KHÔNG phải tông người chơi đang theo. Người chơi rời tông, bị đuổi hay sang tông khác thì truyện vẫn ở đây. */
export const tongTruyen = (r = kiep()) => { const d = duLieu(r); return d?.tong ?? r?.npc?.[d?.td]?.que ?? r?.flags?.mon_phai; };
/** Tông ở slot này còn đứng (nơi không phải tông thì luôn còn). */
export function conDung(ctx, slot) { try { const F = tt.src['core/world/faction']; return !slot || F.destroyedYear(ctx, F.canonKey(ctx, slot)) === undefined; } catch { return true; } }
/** Tông của cốt truyện còn đứng. Bị diệt thì truyện tạm dừng tới khi ma/doi_tong.js dời mọi người đi. */
export const tongCon = (ctx) => conDung(ctx, tongTruyen(ctx.run));
/** Người chơi đang ở trong đúng nơi người ấy đang ở. */
export function coMat(ai) {
  const r = kiep(), n = nguoi(ai, r); if (!n || !r.oNoi) return false;
  try { return tt.src['core/character/npc_place'].npcLocation(tt.game.readCtx(), n) === r.oNoi; } catch (e) { console.warn('[song_nguyet] không hỏi được chỗ của NPC', e); return false; }
}
/** Các cảnh có quà đã qua mà chưa nhận: kiếp chơi từ trước bản có quà. */
export const thieuQua = (d) => Object.keys(TRUYEN).filter((k) => TRUYEN[k].qua && d?.xong?.[k] !== undefined && !(k in (d.qua ?? {})));
/** Gọi hành động của mod mà không làm mất dòng thông báo game đang hiện. */
export const goi = (ten, a = {}) => tt.game.modAction(ID, ten, { ...a, thongBao: kiep()?.thongBao });
export const giuThongBao = (ctx, a) => { if (a.thongBao !== undefined) ctx.run.thongBao = a.thongBao; return 'khong_tick'; };
export const doi = (ms) => new Promise((k) => setTimeout(k, ms));
export function tenTong(r, slot) { try { return tt.game.env.world.info(slot).diaDanh?.ten; } catch { return undefined; } }
