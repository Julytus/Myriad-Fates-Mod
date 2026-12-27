// Chọn lúc tự mở khung: vào tông thì gặp mặt.
import { ID, duLieu, goi, kiep, mod, nguoi, tongTruyen } from './chung.js';
import { moTruyen } from './chay_truyen.js';
import { hop } from './hop.js';
import { canhNgau } from './ngau.js';

/** Chỉ hiện khi người chơi đang rảnh: không trận, không sự kiện, không bảng lớn nào mở. */
const ranh = (r) => r && !r.ketThuc && !r.active && !r.tran && !r.enc && !document.querySelector('.hud-man, .ppl-card-pop, .ui-auction, dialog[open]');
let boNgau = false, hen = 0, dangChay = false, boQua; // boQua: vừa đóng truyện giữa chừng, chờ lần tới vào tông
export const xet = (ms = 500) => { clearTimeout(hen); hen = setTimeout(() => chayHang().catch((e) => { console.error('[song_nguyet]', e); mod.log('Lỗi hộp thoại:', e.message); }), ms); };
async function chayHang() {
  if (dangChay || hop) return;
  const r = kiep(); if (!ranh(r)) { if (r && (canGap(r) || (!boNgau && canhNgau(r)))) xet(1200); return; }
  dangChay = true;
  try {
    if (duLieu(r)?.truyen && duLieu(r).xong?.['1.1'] !== undefined && !r.npc[duLieu(r).mo] && r.oNoi === r.flags?.mon_phai) goi('gap'); // kiếp bắt đầu từ trước khi có Mộ trưởng lão
    if (canGap(r)) {
      if (!duLieu(r)?.truyen || (tongTruyen(r) !== r.flags.mon_phai || !nguoi('td', r) || !nguoi('mo', r))) goi('gap');
      if (duLieu()?.truyen) { await moTruyen('1.1'); boQua = duLieu()?.xong?.['1.1'] === undefined; return; }
    }
    const sk = !boNgau && canhNgau(); if (sk) { boNgau = true; await moTruyen(sk); } // mỗi lần vào một nơi chỉ mở một cảnh; đóng giữa chừng thì nơi sau gặp lại
  } finally { dangChay = false; }
}
/** Đang đứng trong tông của mình (không phải tông tự lập) mà chưa gặp Tuyết Dao. */
function canGap(r) {
  if (!r.oNoi || r.oNoi !== r.flags?.mon_phai) return false;
  const slot = r.flags?.mon_phai, d = r.modData?.[ID]; if (d?.truyen) return !boQua && d.xong?.['1.1'] === undefined && !r.npc[d.td]?.biGiet && !r.admin?.[slot]; if (d?.suong || d?.dao) return false; // kiếp beta: chờ xóa hai người cũ đã (bo_cu.js)
  return typeof slot === 'string' && !r.admin?.[slot];
}
/** Người chơi vào nơi khác, hoặc tự bấm vào người ấy: lại được gặp cảnh đã đóng giữa chừng. */
export const choGapLai = () => { boQua = boNgau = false; };
