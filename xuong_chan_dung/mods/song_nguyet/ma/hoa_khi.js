// Người của cốt truyện không đánh nhau với người chơi (Julytus chốt 30/12/2026): giấu các nút đánh trên thẻ, không làm đối thủ tranh cơ duyên trong bí cảnh, đã lỡ thành kẻ thù thì gỡ, thôi truy đuổi.
// Chỉ áp dụng cho ba người của truyện; NPC khác giữ nguyên luật của game.
import { aiCua, duLieu, giuThongBao, tt } from './chung.js';

const BA = ['td', 'mo', 'kt'], THU = ['ke_thu', 'tu_thu', 'hiem_khich', 'phan_boi', 'doi_thu'];
const laNguoi = (r, id) => { const d = duLieu(r); return !!id && !!d?.truyen && BA.some((k) => d[k] === id); };
const tuNguoiChoi = (n) => n.avenge && !n.avenge.foe; // avenge có foe là thù với NPC khác, không đụng tới

/** Giấu Luận võ, Ra tay, Đe dọa, Hút công trên thẻ người. Bọc hàm của giao diện, không đụng luật nên không khóa Tỉ thí. */
export function giauNutDanh() {
  const g = tt.game, khoa = (noi) => { const ai = noi?.id && aiCua(noi.id); return BA.includes(ai) && !!duLieu()?.truyen; };
  for (const ten of ['confrontCard', 'startDuel', 'strike', 'threaten', 'drainPerson']) {
    const goc = g[ten]; if (typeof goc !== 'function') { console.warn('[song_nguyet] game không còn hàm', ten); continue; }
    g[ten] = function (noi, ...x) { return khoa(noi) ? undefined : goc.call(this, noi, ...x); };
  }
}
/** Tranh cơ duyên: game bốc trúng người của truyện thì đổi sang một người lạ, đúng cách game vẫn bốc khi quanh đó không có ai. Không bốc được thì khỏi tranh, phần thưởng giữ đủ. */
export function khongTranh() {
  const E = tt.src['core/encounter/encounter'], R = tt.src['core/encounter/rival'], goc = R.openRival;
  if (typeof goc !== 'function' || typeof E.registerWaitOpener !== 'function') throw new Error('game đổi cách mở tranh đoạt');
  E.registerWaitOpener('rival_open', (ctx, enc) => {
    const w = enc.waiting?.data; if (laNguoi(ctx.run, w?.pick?.id)) w.pick = R.pickStranger(ctx, enc.slot, 'song_nguyet') ?? {};
    return goc(ctx, enc);
  });
}

/** Chuyện đang chờ (trên bản đồ, hoặc sắp nổ ra) do lòng thù của người ấy mà có. */
const doThu = (ma, vars, id) => vars?.doi_tuong === id && !!tt.game.env.content.encounters.get(ma)?.nhan_mach?.some((x) => THU.includes(x)) && !tt.game.env.content.encounters.get(ma).nhan_mach.includes('quen_biet');
const nutThu = (r, id) => Object.keys(r.nodes ?? {}).filter((s) => r.nodes[s].encounter && doThu(r.nodes[s].encounter, r.nodes[s].vars, id));
const biDuoi = (r) => laNguoi(r, r.truyDuoi?.enemyId);
const canHoaAi = (r, k) => { const id = duLieu(r)[k], n = id && r.npc[id]; return n?.song && (THU.includes(n.danhPhan) || tuNguoiChoi(n) || n.secretGrudge); };
/** Kiếp đã lỡ thành thù (tranh đoạt từ bản trước), hoặc một đường khác của game vẫn làm họ trở mặt. Đang giữa sự kiện hay trận thì chờ xong. */
export const canHoa = (r) => !!r && !r.active && !r.tran && !r.ketThuc && !!duLieu(r)?.truyen && (biDuoi(r) || BA.some((k) => canHoaAi(r, k)));
export function hanhHoa(ctx, a) {
  const r = ctx.run; if (!canHoa(r)) return giuThongBao(ctx, a);
  if (biDuoi(r)) delete r.truyDuoi;
  for (const k of BA) {
    if (!canHoaAi(r, k)) continue; const id = duLieu(r)[k], n = r.npc[id];
    for (const s of nutThu(r, id)) tt.src['core/encounter/director'].clearEncounter(ctx, s);
    if (r.bienCo && (doThu(r.bienCo.encounter, r.bienCo.vars, id) || r.bienCo.vars?.dich === id)) delete r.bienCo;
    if (tuNguoiChoi(n)) delete n.avenge; delete n.secretGrudge; delete n.daBao; if (n.trip?.kind === 'tham') delete n.trip;
    if (THU.includes(n.danhPhan)) tt.src['core/character/npc'].datDanhPhan(ctx, id, 'quen_biet');
    n.haoCam = Math.max(n.haoCam ?? 0, 0); // tranh đoạt trừ xuống -60: để âm thì game lại coi là thù
  }
  return giuThongBao(ctx, a);
}
