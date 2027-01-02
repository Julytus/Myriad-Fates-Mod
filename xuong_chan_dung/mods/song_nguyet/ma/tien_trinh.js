// Cốt truyện đã tới đâu: ai đang có chuyện, ở đâu, đã đủ ngày chưa. Chỉ đọc, không ghi.
import { NGUOI } from '../truyen/nhan_vat.js';
import { DUOI, DUOI_CANH_GIOI, TRUYEN } from '../truyen/index.js';
import { coMat, dich, duLieu, kiep, nguoi, thieuQua, tongCon, tongTruyen, tt } from './chung.js';
import { anhGoc, congThuc } from './hinh.js';
import { noiHen } from './noi_hen.js';

/** Đang đứng đúng chỗ mở sự kiện này. */
export const dungCho = (sk) => { const T = TRUYEN[sk]; return T.noi_o ? !!nguoi(T.ai) && !!kiep().oNoi && kiep().oNoi === noiHen(T.noi_o) : coMat(T.ai); };
/** Mọi người đang có chuyện ở nơi người chơi chưa vào, để bản đồ hiện dấu của từng người. Đứng ngay ngoài cổng thì vẫn hiện. */
export function viecXa() {
  const r = kiep(), ra = []; if (r?.ketThuc) return ra;
  for (const [ai, sk] of dangViec()) {
    const slot = TRUYEN[sk].noi_o ? noiHen(TRUYEN[sk].noi_o) : tt.src['core/character/npc_place'].npcLocation(tt.game.readCtx(), nguoi(ai)); if (!slot || slot === r.oNoi) continue;
    const ct = congThuc(ai); ra.push({ slot, ten: dich(NGUOI[ai].ten), khoa: ai + (ct ?? ''), anh: async () => { if (!ct) return [anhGoc(ai)]; await window.chanDung.sanSang; await window.hinhTron?.sanSang; return [await window.chanDung.layHinh(ct), [76, 46, 232]]; } }); // phần mặt trong ảnh ngực 384x480, như ghim.js của Quỷ Cốc Dị Dung
  }
  return ra;
}
/** Tuyết Dao đang mất tích: từ cuối Múa kiếm dưới trăng tới khi truyện viết tới cảnh tìm thấy cô (chưa có). Lúc này tông bị diệt thì không có cảnh gặp lại cô. */
export const matTich = (x = duLieu()?.xong) => x?.BMN !== undefined;
/** Đã nói dối Tuyết Dao hai lần: giấu cô ở Ấm trà đóng băng, rồi lại bảo không biết ở Ba viên sỏi. */
export const noiDoiHaiLan = (d = duLieu()) => d?.xong?.AT === 1 && !!d.phu?.['BVS.noi_that']?.includes(1);
/** Tông vừa bị diệt, mọi người đã dời đi mà người chơi chưa tìm tới: gặp lại Tuyết Dao trước, mọi cảnh khác đợi sau. */
export const choTimLai = () => !!duLieu()?.doi && !!nguoi('td') && !matTich(duLieu()?.xong);
/** Sự kiện kế tiếp của người này, mở bằng Trò chuyện: chưa qua, và sự kiện đứng trước đã xong. Khuynh Thành còn nợ quà thì đưa bù trước, trừ lúc đã chia tay mà chưa gặp lại (CT tới CD). */
export const keTiep = (ai) => { const x = duLieu()?.xong ?? {}; if (choTimLai()) return ai === 'td' ? 'DT' : undefined; if (ai === 'kt' && (x.CT === undefined || x.CD !== undefined) && thieuQua(duLieu()).length) return 'BU'; return Object.keys(TRUYEN).find((k) => TRUYEN[k].ai === ai && TRUYEN[k].sau && x[k] === undefined && !boQuaSk(k) && x[sauCua(k)] !== undefined && duNghi(k) && duCanhGioi(k)); };
/** Điểm thân với một người: cộng than của các nút đã chọn, tính lại từ xong (nút chính) và phu (nút phụ). truoc: chỉ cộng các cảnh đứng trước cảnh này. */
export const diemThan = (ai, truoc) => { const x = duLieu()?.xong ?? {}, p = duLieu()?.phu ?? {}, het = Object.keys(TRUYEN); return het.slice(0, truoc ? het.indexOf(truoc) : undefined).filter((k) => TRUYEN[k].ai === ai && x[k] !== undefined).reduce((t, k) => t + (TRUYEN[k].buoc.find((b) => b.hoi && !b.phu && (!b.tranh || b.ghi))?.hoi.find((n) => n.ma === x[k])?.than ?? 0) + TRUYEN[k].buoc.filter((b) => b.hoi && b.nho).reduce((c, b) => c + b.hoi.reduce((q, n) => q + ((p[`${k}.${b.nho}`] ?? []).includes(n.ma) ? n.than ?? 0 : 0), 0), 0), 0); };
/** Đủ thân để có sự kiện này, chỉ tính các cảnh trước nó: thân thêm ở cảnh sau thì cũng không quay lại nữa. Cửa sổ chơi thử bỏ chờ thì bỏ luôn điều kiện này. */
const duThan = (k) => diemThan(TRUYEN[k].ai, k) >= (TRUYEN[k].du_than ?? 0) || !!localStorage.getItem('song_nguyet:bo_cho');
/** Đã tới cảnh giới (canh_gioi) và tiểu cảnh giới (tieu) mà sự kiện đòi; cảnh giới cao hơn thì tiểu cảnh giới nào cũng được. Cửa sổ chơi thử bỏ chờ thì bỏ luôn điều kiện này. */
const duCanhGioi = (k) => { const { canh_gioi: cg = 0, tieu = 0 } = TRUYEN[k], nv = kiep().nhanVat; return nv.canhGioi > cg || (nv.canhGioi === cg && (nv.tieuCanhGioi ?? 0) >= tieu) || !!localStorage.getItem('song_nguyet:bo_cho'); };
/** Đã qua một cảnh đứng sau cảnh này trong cùng mạch. Nhờ vậy bản mới chèn thêm cảnh vào giữa thì người đã đi quá không bị kéo ngược lại. */
const daQua = (k) => Object.keys(duLieu()?.xong ?? {}).some((m) => { for (let s = TRUYEN[m]?.sau; s; s = TRUYEN[s]?.sau) if (s === k) return true; return false; });
/** Sự kiện có điều kiện neu hoặc du_than mà kiếp này không thỏa: không bao giờ mở; sự kiện đứng sau nối vào cái đứng trước nó. */
const boQuaSk = (k) => { const { neu } = TRUYEN[k], x = duLieu()?.xong ?? {}; if (x[k] === undefined && (!duThan(k) || daQua(k))) return true; if (TRUYEN[k].hai_doi && x.BVS !== undefined && !noiDoiHaiLan()) return true; return !!neu && x[neu[0]] !== undefined && x[neu[0]] !== neu[1]; }, sauCua = (k) => { let s = TRUYEN[k].sau; while (s && boQuaSk(s)) s = TRUYEN[s].sau; return s; };
/** Đã đủ khoảng nghỉ kể từ sự kiện đứng trước. Xong từ trước khi có khoảng nghỉ thì coi như đủ. localStorage['song_nguyet:bo_cho']: bỏ chờ, chỉ dùng khi thử. */
function duNghi(k) { const sau = sauCua(k); let { nghi = 0, sau: s } = TRUYEN[k]; for (; s !== sau; s = TRUYEN[s].sau) if (TRUYEN[s].du_than) nghi += TRUYEN[s].nghi; /* bỏ qua cảnh vì chưa đủ thân thì vẫn chờ cả phần của nó */ const luc = duLieu()?.luc?.[sau]; return !nghi || luc === undefined || kiep().nam >= luc + nghi - 1e-6 || !!localStorage.getItem('song_nguyet:bo_cho'); }
/** [người, sự kiện] đang chờ người chơi ở bất cứ đâu, kể cả 1.1 đã đóng giữa chừng. */
const dangViec = () => { const d = duLieu(); if (!d?.truyen || !tongCon(tt.game.readCtx()) || (d.xong?.['1.1'] === undefined && kiep().flags?.mon_phai !== tongTruyen())) return []; /* chưa gặp mà đã rời tông: chờ vào tông mới (hanhGap) */ return [...new Set(Object.values(TRUYEN).map((T) => T.ai))].map((ai) => [ai, d.xong?.['1.1'] === undefined ? '1.1' : keTiep(ai)]).filter(([ai, sk]) => sk && TRUYEN[sk].ai === ai && nguoi(ai)); };
/** Tới thăm Tuyết Dao lúc chưa có sự kiện: trước TD5 thì cửa khóa, sau đó thì bị đuổi, mỗi lần một câu, chưa đủ cảnh giới thì câu đầu nói rõ phải tới đâu. Từ DC: đã đưa đan thì cô đang ngủ, tới Hai bước (TD6); chịu đợi thì cô đáp qua cửa, tới khi tự ra (DC2) thì để câu của game. */
let lanDuoi = 0;
const doiCua = (x) => x.DC === 1 && x.DC2 === undefined;
/** Cô còn đóng cửa: cột Trước mắt có dòng Thăm. */
export const dongCua = () => { const x = duLieu()?.xong ?? {}; return x.TD5 !== undefined && (x.DC === undefined || doiCua(x)); };
const dangNgu = (x) => x.DC === 0 && x.TD6 === undefined, khoaCua = (x) => x['2.2'] !== undefined && x.TD5 === undefined;
/** Những ngày cô đóng cửa, không gặp mặt ai. */
export const coDongCua = () => { const x = duLieu()?.xong ?? {}; return dongCua() || khoaCua(x) || dangNgu(x); };
/** Ghi chú của dòng Thăm ở cột Trước mắt, undefined là không có dòng ấy. Cô không còn trong danh sách người ở nơi chốn nên mọi cảnh thăm đều phải mở được từ đây. */
export const dongTham = () => { const x = duLieu()?.xong ?? {}; return dangNgu(x) ? 'Cô đang ngủ' : dongCua() || (khoaCua(x) && !dangCho().length) /* ở đây đang có chuyện khác thì khỏi hiện */ ? 'Cô không muốn gặp ai' : undefined; };
export const tham = () => { const x = duLieu()?.xong ?? {}; if (doiCua(x)) return 'cho'; if (x.DC !== undefined) return dangNgu(x) ? 'ngu' : undefined; const ds = duCanhGioi('DC') ? DUOI : [DUOI_CANH_GIOI, ...DUOI]; return x.TD5 !== undefined ? ds[lanDuoi++ % ds.length] : x['2.2'] !== undefined ? 'cua' : undefined; };
/** Trong đó, việc mở được ngay chỗ người chơi đứng: hiện thành một dòng trong cột Trước mắt. */
export const dangCho = () => dangViec().filter(([, sk]) => dungCho(sk));
