// Ghé thăm bất ngờ: chọn lúc Tuyết Dao hoặc Khuynh Thành tự tìm tới người chơi. Lời ở truyen/tham_hoi.js.
// Kiếp ghi ở modData.song_nguyet.ngau: { thuong, oan, dem: mức đã xét lần trước (bậc thương thế, năm của mối thù mới nhất, số cảnh đã qua) · cho: { canh, tu, han, npc } cảnh đang chờ · ve: { canh, tu, npc } chuyến đòi nợ sắp về · luc: { hoi, ghen, chung } năm gặp gần nhất · xem: số lần đã xem từng cảnh · gap: [[người, năm]] · dan: [người, năm] lần cho đan gần nhất · qua, doi_lai, ten: để điền lời }
import { TRUYEN } from '../truyen/index.js';
import { duLieu, giuThongBao, kiep, nguoi, tongCon, tt } from './chung.js';
import { traoQua } from './tang.js';
import { choTimLai, dangCho, diemThan, matTich } from './tien_trinh.js';

const THANG = 1 / 12, NGAY = 1 / 365;
const TI_LE = { nhe: 0.2, nang: 0.5, thu: 0.5, ghen: 0.4 }, NGHI = { hoi: 5, ghen: 5, chung: 5, ve: 1, truyen: 10 * NGAY }; // tỉ lệ mỗi lần xét; số năm phải cách nhau. chung: giữa hai lần ghé bất kỳ, của bất kỳ ai (Julytus 30/12/2026: đi xa hay bế quan lâu xong thì cứ mỗi thành lại gặp một lần, vì trước đây chỉ cách một tháng); ve: chuyến đòi nợ đã hẹn; truyen: cách cảnh của cốt truyện vừa xem
const NOI = ['tong_mon', 'thanh', 'tran', 'kinh_do']; // chỉ tìm tới ở nơi có người, không giữa rừng
/** Người ấy lúc này có đi tìm người chơi được không. Tuyết Dao: trong những ngày đóng cửa thì không. Ghen thì phải thân hơn: sau Hai bước, sau hội ngộ. Khuynh Thành: từ lúc chia tay (CT) tới Câu để dành (CD) thì không, vì ở đó bà mới gặp lại bạn ("Hóa ra còn sống"). */
const DI_DUOC = { td: (x, ghen) => x.TD6 !== undefined || (!ghen && x.TD2 !== undefined && x['2.1'] === undefined), kt: (x, ghen) => x.CD !== undefined || (!ghen && x.KT3 !== undefined && x.CT === undefined) };
/** Tuyết Dao mất tích: cô không ghé nữa, không ai ghen; Khuynh Thành thì từ lúc ấy tới khi báo tin xong (BTT) mới ghé lại. */
const vang = (k, x, ghen) => matTich(x) && (k === 'td' || ghen || x.BTT === undefined);
const aiDi = (r, d, ghen) => ['td', 'kt'].filter((k) => nguoi(k, r) && !vang(k, d.xong ?? {}, ghen) && DI_DUOC[k](d.xong ?? {}, ghen));
const oanMoi = (r) => (r.grudges ?? []).reduce((m, g) => Math.max(m, g.nam), -1), soCanh = (d) => Object.keys(d.xong ?? {}).length;
const tat = () => !!localStorage.getItem('song_nguyet:tat_ngau'); // chỉ dùng khi thử các bài khác: khách ghé bất ngờ làm bài thử lạc

/** Có gì đổi từ lần xét trước không. Hỏi sau mỗi lần game đổi trạng thái nên phải nhẹ. */
export function canXet(r) {
  const d = r?.modData?.song_nguyet; if (!d?.truyen || r.ketThuc || r.tran || tat()) return false; const n = d.ngau;
  return !n || r.nhanVat.thuongThe !== n.thuong || oanMoi(r) > n.oan || soCanh(d) !== n.dem || (n.cho && r.nam > n.cho.han);
}
/** Điểm thân từng người, đưa kèm lúc gọi hành động để ai thân hơn thì dễ tới hơn. */
export const canNang = () => ({ td: 1 + diemThan('td'), kt: 1 + diemThan('kt') });

/** Bản ít xem nhất của loại này với người này. */
const banIt = (n, loai, ai) => Object.keys(TRUYEN).filter((k) => TRUYEN[k].ngau === loai && TRUYEN[k].ai === ai).sort((a, b) => (n.xem[a] ?? 0) - (n.xem[b] ?? 0))[0];
/** Ai đang bị bỏ quên: người kia vừa cho đan trong nửa năm, hoặc trong một năm người kia gặp ít nhất hai lần và nhiều hơn. Lần gặp gần nhất phải là với người kia, vì lời ghen nói như vừa mới gặp. */
function aiGhen(r, d, n) {
  const gap = [...Object.entries(d.luc ?? {}).map(([k, nam]) => [TRUYEN[k]?.ai, nam]), ...(n.gap ?? [])].filter(([, nam]) => r.nam - nam <= 1), dem = (ai) => gap.filter(([k]) => k === ai).length, cuoi = (ai) => Math.max(-1e9, ...[...gap, ...(n.dan ? [n.dan] : [])].filter(([k]) => k === ai).map(([, nam]) => nam));
  return aiDi(r, d, true).filter((ai) => { const kia = ai === 'td' ? 'kt' : 'td'; return cuoi(kia) > cuoi(ai) && ((n.dan?.[0] === kia && r.nam - n.dan[1] <= 0.5) || (dem(kia) >= 2 && dem(kia) > dem(ai))); });
}
/** Hành động ngau: xét những gì vừa đổi, tới lượt thì đặt một cảnh vào chỗ chờ. */
export function hanhNgau(ctx, a, h) {
  const r = ctx.run, d = JSON.parse(JSON.stringify(h.data() ?? {})), t = r.nhanVat.thuongThe; if (!d.truyen) return giuThongBao(ctx, a);
  const moc = { thuong: t, oan: oanMoi(r), dem: soCanh(d) }; if (!d.ngau) { d.ngau = { ...moc, luc: {}, xem: {} }; h.setData(d); return giuThongBao(ctx, a); } // lần đầu: chỉ lấy mốc, chuyện cũ không tính
  const n = d.ngau, tang = t > n.thuong, thu = moc.oan > n.oan && r.grudges.find((g) => g.nam === moc.oan)?.npc, canhMoi = moc.dem !== n.dem; Object.assign(n, moc);
  if (n.cho && (r.nam > n.cho.han || (!t && TRUYEN[n.cho.canh]?.ngau === 'hoi'))) delete n.cho; // để lâu quá, hoặc đã lành thì thôi
  const duNam = (loai) => n.luc[loai] === undefined || r.nam - n.luc[loai] >= NGHI[loai], du = (loai) => duNam(loai) && duNam('chung'), dat = (loai, ds, tu, han, them) => {
    const nang = ds.map((k) => a.than?.[k] ?? 1); let x = h.random() * nang.reduce((p, q) => p + q, 0), i = 0; while (i < ds.length - 1 && (x -= nang[i]) >= 0) i++;
    n.cho = { canh: banIt(n, loai, ds[i]), tu: r.nam + tu, han: r.nam + han, ...them };
  };
  const di = aiDi(r, d), choLoai = n.cho && TRUYEN[n.cho.canh]?.ngau, ke = thu && r.npc[thu];
  if (ke?.song && !['td', 'mo', 'kt'].some((k) => d[k] === thu) && di.length && !n.ve && du('hoi') && h.random() < TI_LE.thu) dat('thu', di, 0, 0.5, { npc: thu });
  else if (tang && di.length && !['hoi', 'thu'].includes(choLoai) && du('hoi') && h.random() < (t >= 2 ? TI_LE.nang : TI_LE.nhe)) dat('hoi', di, 0, 0.5);
  else if (canhMoi && !n.cho && du('ghen')) { const ds = aiGhen(r, d, n); if (ds.length && h.random() < TI_LE.ghen) dat('ghen', ds, THANG, 1); }
  h.setData(d); return giuThongBao(ctx, a);
}
/** Hành động ngau_xong: ghi khi đã chọn nút. Đan và linh thạch vào túi ngay lúc này, đóng khung sau đó cũng không mất. */
export function hanhNgauXong(ctx, a, h) {
  const r = ctx.run, d = JSON.parse(JSON.stringify(h.data() ?? {})), T = TRUYEN[a.sk], n = d.ngau; if (!T?.ngau || !n) return giuThongBao(ctx, a);
  const o = T.ngau === 've' ? 've' : 'cho', x = n[o]; if (x?.canh !== a.sk) return giuThongBao(ctx, a); // không phải cảnh đang chờ: mở lại từ chỗ khác, đừng cho quà lần nữa
  delete n[o]; delete n.qua; n.xem[a.sk] = (n.xem[a.sk] ?? 0) + 1; n.luc.chung = r.nam; if (T.ngau === 'hoi' || T.ngau === 'thu') n.luc.hoi = r.nam; if (T.ngau === 'ghen') n.luc.ghen = r.nam;
  n.gap = [...(n.gap ?? []), [T.ai, r.nam]].filter(([, nam]) => r.nam - nam <= 1); if (x.npc) n.ten = r.npc[x.npc]?.ten ?? n.ten;
  if (T.ngau === 'hoi' || (T.ngau === 'thu' && r.nhanVat.thuongThe > 0)) { n.qua = traoQua(ctx, 'tri_thuong'); n.dan = [T.ai, r.nam]; }
  if (T.ngau === 'thu' && a.chon === 1) n.ve = { canh: a.sk.replace('thu_', 've_'), tu: r.nam + THANG, npc: x.npc };
  if (T.ngau === 've') n.doi_lai = traoQua(ctx, 'doi_lai');
  if (T.ngau !== 'ghen') n.dem = -1; // vừa có thêm một lần gặp: xét xem người kia có ghen không
  h.setData(d); return giuThongBao(ctx, a);
}
/** Cảnh ghé thăm mở được ngay lúc này, nơi này. Không chen vào khi có chuyện của cốt truyện đang chờ tại đây hoặc vừa xem xong. */
export function canhNgau(r = kiep()) {
  const d = duLieu(r), n = d?.ngau; if (!r?.oNoi || (!n?.cho && !n?.ve) || tat()) return undefined;
  if (!NOI.includes(tt.game.env.world.info(r.oNoi)?.diaDanh?.loai) || !tongCon(tt.game.readCtx()) || dangCho().length || choTimLai()) return undefined;
  const cuoi = Math.max(-1e9, ...Object.values(d.luc ?? {})); if (r.nam - cuoi < NGHI.truyen) return undefined;
  return [n.ve, n.cho].find((x) => x && r.nam - (n.luc.chung ?? -1e9) >= (x === n.ve ? NGHI.ve : NGHI.chung) - 1e-6 && TRUYEN[x.canh] && r.nam >= x.tu - 1e-6 && !(r.nam > x.han) && aiDi(r, d, TRUYEN[x.canh].ngau === 'ghen').includes(TRUYEN[x.canh].ai) && (TRUYEN[x.canh].ngau !== 'hoi' || r.nhanVat.thuongThe > 0))?.canh;
}
