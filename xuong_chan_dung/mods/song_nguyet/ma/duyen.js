// Khóa tình duyên với người của cốt truyện tới khi truyện cho phép (Julytus chốt 26/12/2026): giữ ở mức Quen biết, giấu nút Kết giao, Tỏ lòng, Ngỏ ý. Hảo cảm vẫn tăng như thường.
// Mở khóa: ghi mo_duyen: '<mã cảnh>' cho người ấy ở truyen/nhan_vat.js, xong cảnh đó thì game lại như cũ.
import { NGUOI } from '../truyen/nhan_vat.js';
import { aiCua, dich, duLieu, giuThongBao, kiep, tt } from './chung.js';

const THAN = ['bang_huu', 'tri_ky', 'ket_nghia', 'dao_lu', 'concubine']; // bằng hữu cũng chặn: từ đó game tự mở Rung động, Nhân duyên, Thăm bạn cũ, đồng hành
const dangKhoa = (ai, r) => { const d = duLieu(r), mo = NGUOI[ai]?.mo_duyen; return !!d?.truyen && ['td', 'mo', 'kt'].includes(ai) && !(mo && d.xong?.[mo] !== undefined); };
const honPhoi = (r, n) => (n.bonds ?? []).filter((b) => b.kind === 'consort' && r.npc[b.id]);
/** Chặn từ gốc (Julytus dặn 26/12/2026: game không được tự gắn tình ý hay hôn phối cho ba người này). Hai cửa có sẵn của game:
 *  bondBlockers: mọi lần lên bằng hữu, đạo lữ... với người chơi đều hỏi qua đây; sự kiện gắn tình ý cho người mới Quen biết cũng phải qua bước bằng hữu nên không gắn được.
 *  marriageHooks.gate: mọi lần NPC tự cưới nhau đều hỏi qua đây. Ba người này không bao giờ tự cưới, kể cả khi đã mở khóa. */
export function chanTuGoc() {
  const N = tt.core['character/npc'], H = tt.core['character/npc_bonds'].marriageHooks /* hai bảng này không phải hàm nên chỉ có ở tuTien.core, tuTien.src không có */, laNguoi = (r, id) => { const d = duLieu(r); return !!d?.truyen && ['td', 'mo', 'kt'].some((k) => d[k] && d[k] === id); };
  N.bondBlockers.push((ctx, n, bac) => { if (!THAN.includes(bac)) return undefined; const d = duLieu(ctx.run), k = d && ['td', 'mo', 'kt'].find((k) => d[k] && ctx.run.npc[d[k]] === n); return k && dangKhoa(k, ctx.run) ? dich('duyên chưa tới') : undefined; });
  const goc = H.gate; H.gate = (ctx, a, b) => laNguoi(ctx.run, a) || laNguoi(ctx.run, b) || !!goc?.call(H, ctx, a, b);
}
/** Gỡ sạch tình ý, hôn phối, đồng hành của một NPC với người chơi và với NPC khác; hảo cảm giữ nguyên. */
export function goQuanHe(ctx, id) {
  const r = ctx.run, n = r.npc[id], B = tt.src['core/character/npc_bonds'];
  for (const b of honPhoi(r, n)) B.dropConsort(ctx, id, b.id);
  delete n.tinhY; delete n.oneSidedLove; delete n.confessYear;
  if (!THAN.includes(n.danhPhan)) return;
  if (r.companions) { r.companions = r.companions.filter((c) => c.npc !== id); if (!r.companions.length) delete r.companions; }
  if (r.family?.pending) r.family.pending = r.family.pending.filter((x) => x.partner !== id);
  if (r.clanJoin?.kind === 'spouse' && r.clanJoin.via === id) r.clanJoin.kind = 'adopted'; // như game làm khi gỡ đạo lữ: vẫn là người nhà
  if (r.mainConsort === id) delete r.mainConsort;
  tt.src['core/character/npc'].datDanhPhan(ctx, id, 'quen_biet'); // hàm của game: trả chỗ ở, ghi nhật ký; hảo cảm giữ nguyên
}
/** Người đang vướng quan hệ mà truyện chưa cho: kiếp có từ trước khi khóa, hoặc một đường nào đó lọt qua chanTuGoc. Đang giữa sự kiện hay trận thì chờ xong. */
export const canGo = (r) => (!r || r.active || r.tran || r.ketThuc ? [] : ['td', 'mo', 'kt'].filter((k) => { const n = r.npc[duLieu(r)?.[k]]; return n?.song && dangKhoa(k, r) && (n.tinhY || THAN.includes(n.danhPhan) || honPhoi(r, n).length); }));
export function hanhDuyen(ctx, a) {
  for (const k of canGo(ctx.run)) goQuanHe(ctx, duLieu(ctx.run)[k]);
  return giuThongBao(ctx, a);
}
/** Giấu các nút trên thẻ người. Bọc hàm của giao diện, không đụng luật nên không khóa Tỉ thí. */
export function chanNut() {
  const g = tt.game, { personCard, startBond } = g, khoa = (id) => { const ai = id && aiCua(id); return !!ai && dangKhoa(ai, kiep()); };
  g.personCard = function (...x) { const t = personCard.apply(this, x); if (!t || !khoa(t.person?.npcId)) return t; const { bondCommand, breakUp, ...con } = t; return con; };
  g.startBond = function (noi, ...x) { return khoa(noi?.id) ? undefined : startBond.call(this, noi, ...x); };
}
