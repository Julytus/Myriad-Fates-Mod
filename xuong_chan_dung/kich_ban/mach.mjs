// Kịch bản: chơi liền một kiếp từ 1.1 tới cảnh cuối, không nhảy cóc: chỉ cho ngày trôi, thấy dấu trên bản đồ thì tới, bấm dòng có chuyện. Kiểm: không kẹt, đúng thứ tự, đủ ngày, đủ cảnh theo nút đã chọn, không sót chữ {…}, tranh nào cũng lên. PHAN=1: luôn nút đầu; 2: luôn nút cuối; 3 trở lên: chọn ngẫu nhiên theo số ấy; số chẵn từ 4: để TD5 tới lúc không còn việc nào khác. DT=1: điện thoại. LE=1: không có Quỷ Cốc Dị Dung.
export default async ({ chay, sleep, gui }) => {
  let hong = 0; const kiem = (t, ok, x) => { if (!ok) hong++; console.log(ok ? 'đạt' : 'HỎNG', t, ok ? '' : JSON.stringify(x)); }, P = +(process.env.PHAN ?? 1); let hat = P * 7919;
  const chon = (n) => P === 1 ? 0 : P === 2 ? n - 1 : (hat = (hat * 1103515245 + 12345) % 2147483648, Math.floor(hat / 65536) % n);
  if (process.env.DT) await gui('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  const doi = async (f, ms = 12000) => { for (const h = Date.now() + ms; Date.now() < h; await sleep(50)) { const v = await chay(f).catch(() => 0); if (v) return v; } };
  const T = await doi(() => window.songNguyet?.truyen && Object.fromEntries(Object.entries(window.songNguyet.truyen).filter(([, t]) => !t.lap).map(([k, t]) => [k, { ai: t.ai, sau: t.sau, nghi: t.nghi ?? 0, neu: t.neu, hai: t.hai_doi, du: t.du_than ?? 0, nut: t.buoc.filter((b) => b.hoi).flatMap((b) => b.hoi.map((n) => [n.chu, n.than ?? 0])) }])));
  /** Đi hết cảnh đang mở. Trả về các nút đã bấm và những chỗ sai. */
  const di = async () => { const bam = [], sai = []; let so = 0; for (; so < 60; so++) {
    const x = await doi(() => { const h = document.querySelector('.sn-hop:not(.khuat)'); if (!h) return { het: 1 }; const t = [...h.querySelectorAll('.sn-tranh:not(.khuat)')].at(-1), gon = (e) => { const q = e.getBoundingClientRect(); return q.left >= 0 && q.right <= innerWidth && q.top >= 0 && q.bottom <= innerHeight; };
      if (h.classList.contains('co-tranh')) { const b = t?.querySelector('button'); return b && !b.disabled && { k: t.querySelector('p').textContent, nut: [...t.querySelectorAll('button')].map((b) => b.textContent), w: t.querySelector('img').naturalWidth, gon: gon(t) }; }
      const nut = [...h.querySelectorAll('.sn-nut button')]; if (!nut.length) { h.querySelector('.sn-khung').click(); return 0; }
      return { k: h.querySelector('.sn-loi').textContent, nut: nut.map((b) => b.textContent), w: 1120, gon: gon(h.querySelector('.sn-khung')) }; });
    if (!x) { sai.push('đứng hình'); break; } if (x.het) break; if (!x.gon || x.w !== 1120 || !x.k.trim() || /[{}]|undefined/.test(x.k + x.nut.join())) sai.push(x);
    const i = x.nut.length > 1 ? chon(x.nut.length) : 0; if (x.nut.length > 1) bam.push(x.nut[i]);
    await chay((k) => { const h = document.querySelector('.sn-hop:not(.khuat)'), t = [...h.querySelectorAll('.sn-tranh:not(.khuat)')].at(-1); (h.classList.contains('co-tranh') ? t.querySelectorAll('button') : h.querySelectorAll('.sn-nut button'))[k].click(); }, i); await sleep(260); } await sleep(300); return { bam, sai, so }; };
  await chay(() => { const t = window.tuTien, g = t.game, w = g.env.world, s = w.slots.find((s) => !s.an && w.info(s.id).diaDanh?.loai === 'tong_mon'); g.act((c) => { t.src['core/progress/tong_mon'].vaoTongMon(c, s.id); c.run.viTri = c.run.oNoi = s.id; return 'khong_tick'; }); });
  await doi(() => document.querySelector('.sn-hop')?.dataset.canh === '1.1'); await sleep(process.env.LE ? 300 : 3000);
  const qua = [], bamHet = [], kep = []; let cg = 0;
  const ghi = async (sk) => { const r = await di(); qua.push(sk); bamHet.push(...r.bam.map((b) => [sk, b])); if (r.sai.length || !r.so) kiem(`${sk}: khung, tranh, chữ`, false, r); };
  await ghi('1.1');
  /** Đứng ngoài mọi nơi, cho trôi từng 3 ngày tới khi bản đồ có dấu; hai năm không có gì là kẹt. */
  const cho = () => chay(async () => { const S = window.songNguyet, g = window.tuTien.game; for (let n = 0; n < 250; n++) { g.act((c) => { c.run.nam += n ? 3 / 365 : 0; c.run.oNoi = null; return 'khong_tick'; }); const v = S.viecXa().map((x) => [x.slot, x.ten]); if (v.length) return v; if (n % 25 === 24) await new Promise((k) => setTimeout(k, 0)); } return []; });
  for (let n = 0; n < 95; n++) {
    let v = await cho();
    if (!v.length) { kep.push(qua.at(-1)); if (cg === 2) break; const [c, t] = [[2, 0], [2, 3]][cg++]; await chay((c, t) => { window.tuTien.game.act((x) => { x.run.nhanVat.canhGioi = c; x.run.nhanVat.tieuCanhGioi = t; return 'khong_tick'; }); }, c, t); continue; }
    if (P >= 4 && P % 2 === 0 && v.length > 1) v = [...v.filter((x) => !/Tuyết Dao/.test(x[1])), ...v];
    await chay((s) => { window.tuTien.game.act((c) => { c.run.viTri = c.run.oNoi = s; return 'khong_tick'; }); }, v[0][0]);
    const ten = v[0][1], bam = await doi(`() => { const b = [...document.querySelectorAll('button')].filter((b) => b.getClientRects().length && /có chuyện|Thư phòng|Tới phòng/.test(b.textContent)); const x = b.find((b) => b.textContent.includes(${JSON.stringify(ten)})) ?? b[0]; if (x) { x.click(); return x.textContent; } }`, 5000);
    const sk = bam && await doi(() => document.querySelector('.sn-hop:not(.khuat)')?.dataset.canh, 5000); if (!sk) { kiem('tới nơi có dấu thì có dòng để bấm', false, [qua.at(-1), v, bam]); break; }
    if (qua.includes(sk)) { kiem('không diễn lại cảnh cũ', false, [sk, qua]); break; } await ghi(sk);
  }
  const d = await chay(() => { const { xong, luc, phu } = window.tuTien.state().run.modData.song_nguyet; return { xong, luc, phu }; });
  const than = bamHet.filter(([sk]) => T[sk].ai === 'kt' && Object.keys(T).indexOf(sk) < Object.keys(T).indexOf('KT4')).reduce((t, [sk, b]) => t + (T[sk].nut.find(([c]) => c === b)?.[1] ?? 0), 0);
  const can = Object.keys(T).filter((k) => k !== 'BU' && k !== 'DT' && (!T[k].neu || d.xong[T[k].neu[0]] === T[k].neu[1]) && (!T[k].hai || (d.xong.AT === 1 && d.phu?.['BVS.noi_that']?.[0] === 1)) && (k !== 'KT4' || than >= T.KT4.du)), thieu = can.filter((k) => !qua.includes(k)), thua = qua.filter((k) => !can.includes(k));
  kiem(`đủ cảnh theo nút đã chọn: ${qua.length} cảnh`, !thieu.length && !thua.length /* BU chỉ dành cho kiếp cũ còn thiếu quà: kiếp mới mà thấy là sai */, { thieu, thua, than }); kiem('ghi vào kiếp đúng các cảnh đã qua', JSON.stringify(Object.keys(d.xong).sort()) === JSON.stringify([...qua].sort()), Object.keys(d.xong));
  const som = qua.filter((k) => { let s = T[k].sau, n = T[k].nghi; while (s && !qua.includes(s)) s = T[s].sau; return s && (qua.indexOf(s) > qua.indexOf(k) || d.luc[k] < d.luc[s] + n - 1e-6); }); kiem('đúng thứ tự, đủ ngày nghỉ', !som.length, som);
  kiem('chỉ dừng ở ba chỗ: chờ Trúc Cơ, chờ Đại viên mãn, hết truyện', JSON.stringify(kep) === JSON.stringify(['1.1', T.TD5 && qua.indexOf('TD5') > qua.indexOf('CT') ? 'TD5' : 'CT', qua.at(-1)]) && qua.at(-1) === 'BTT', kep);
  const g = await chay(() => ({ loi: window.tuTien.state().error ?? null, dev: window.tuTien.state().run.devUsed ?? null })); kiem('không lỗi, không cờ Dev', !g.loi && !g.dev, g);
  console.log('mạch:', qua.join(' '), '| nút:', JSON.stringify(d.xong), '| số năm:', (d.luc[qua.at(-1)] - d.luc['1.1']).toFixed(1)); console.log(hong ? `HỎNG ${hong}` : 'TẤT CẢ ĐẠT');
};
