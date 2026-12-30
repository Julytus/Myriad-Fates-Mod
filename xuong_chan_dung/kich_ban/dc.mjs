// Kịch bản: Đêm cửa mở (DC) và Cửa tự mở (DC2), rồi Hai bước (TD6) một tháng sau. DC chỉ mở khi đủ hai tháng sau CT VÀ người chơi từ Trúc Cơ Đại viên mãn trở lên; đúng lời từng ngả. PHAN=1: vẫn tiến vào, đưa đan, mở ở Trúc Cơ Đại viên mãn, xong thì cô ngủ, không có DC2; PHAN=2: chịu đợi, mở ở Kết Đan Sơ kỳ, sáu tháng sau mới có DC2. DT=1: điện thoại. LE=1: không có Quỷ Cốc Dị Dung.
export default async ({ chay, chup, sleep, gui }) => {
  let hong = 0; const kiem = (t, ok, x) => { if (!ok) hong++; console.log(ok ? 'đạt' : 'HỎNG', t, ok ? '' : JSON.stringify(x)); };
  if (process.env.DT) await gui('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  const doi = async (f, ms = 12000) => { for (const h = Date.now() + ms; Date.now() < h; await sleep(80)) { const v = await chay(f).catch(() => 0); if (v) return v; } };
  const xong = () => chay(() => window.tuTien.state().run.modData.song_nguyet.xong);
  /** Đi hết một cảnh, chọn nút thứ i ở chỗ có nhiều nút. Mỗi bước: "tranh:lời kể" hoặc "người:câu". */
  const di = async (i, anh) => { const ra = []; for (let n = 0; n < 30; n++) {
    const x = await doi(() => { const h = document.querySelector('.sn-hop:not(.khuat)'); if (!h) return { het: 1 }; const t = [...h.querySelectorAll('.sn-tranh:not(.khuat)')].at(-1), gon = (e) => { const q = e.getBoundingClientRect(); return q.left >= 0 && q.right <= innerWidth && q.top >= 0 && q.bottom <= innerHeight; };
      if (h.classList.contains('co-tranh')) { const b = t?.querySelector('button'); return b && !b.disabled && { k: 'tranh:' + t.querySelector('p').textContent, nut: [...t.querySelectorAll('button')].map((b) => b.textContent), w: t.querySelector('img').naturalWidth, gon: gon(t) }; }
      const nut = [...h.querySelectorAll('.sn-nut button')]; if (!nut.length) { h.querySelector('.sn-khung').click(); return 0; }
      const ai = h.querySelector('.sn-ten.ai'), hien = getComputedStyle(ai).visibility !== 'hidden'; return { k: (h.dataset.noi === 'ta' ? 'ta' : h.dataset.vai ?? h.dataset.ai) + ':' + h.querySelector('.sn-loi').textContent, nut: nut.map((b) => b.textContent), ten: hien && ai.textContent, hinh: h.dataset.hinhAi, an: getComputedStyle(h.querySelector('.sn-hinh.ai')).visibility === 'hidden', w: 1120, gon: gon(h.querySelector('.sn-khung')) }; });
    if (!x || x.het) break; ra.push(x); if (anh) { await sleep(500); await chup(`${anh}_${n}`); }
    await chay((k) => { const h = document.querySelector('.sn-hop:not(.khuat)'), t = [...h.querySelectorAll('.sn-tranh:not(.khuat)')].at(-1); (t ? [...t.querySelectorAll('button')].slice(0, k + 1).at(-1) : [...h.querySelectorAll('.sn-nut button')].slice(0, k + 1).at(-1)).click(); }, x.nut.length > 1 ? i : 0); await sleep(320); } await sleep(400); return ra; };
  const loi = (r) => r.map((x) => x.k).join('|'), gon = (r) => r.length > 0 && r.every((x) => x.gon && x.w === 1120);
  const dong = () => chay(() => [...new Set([...document.querySelectorAll('button')].filter((b) => b.getClientRects().length && /có chuyện|Thư phòng|Tới phòng|Thăm Mộ/.test(b.textContent)).map((b) => b.textContent))]), bam = (c) => chay((c) => { [...document.querySelectorAll('button')].filter((b) => b.getClientRects().length && b.textContent.includes(c)).at(-1)?.click(); }, c), mo = async (sk, i, anh) => { await chay((s) => { window.songNguyet.moTruyen(s); }, sk); return di(i, anh); };
  await chay(() => { const t = window.tuTien, g = t.game, w = g.env.world, s = w.slots.find((s) => !s.an && w.info(s.id).diaDanh?.loai === 'tong_mon'); g.act((c) => { t.src['core/progress/tong_mon'].vaoTongMon(c, s.id); c.run.viTri = c.run.oNoi = s.id; return 'khong_tick'; }); });
  await doi(() => document.querySelector('.sn-hop')?.dataset.canh === '1.1'); await sleep(process.env.LE ? 300 : 3000);
  await chay(() => { document.querySelector('.sn-dong')?.click(); for (const sk of ['1.1', 'LL1', 'LL2', 'LL3', 'TD2', 'MO1', 'TD4', '2.1', '2.2', '3.1', '3.2', 'KT1', 'TD5', '4.1', '4.2', 'KT2', 'KT3', 'KT5', 'HD', 'KT6', 'DG', 'KT4', 'CT']) window.tuTien.game.modAction('song_nguyet', 'xong', { sk, chon: 0 }); });
  const qua = async (ngay) => { await chay((n) => { window.tuTien.game.act((c) => { c.run.nam += n / 365; c.run.viTri = c.run.oNoi = c.run.flags.mon_phai; return 'khong_tick'; }); }, ngay); await sleep(900); };
  /** Chưa đủ ngày thì chưa có dòng; đủ rồi thì mở bằng dòng ấy. */
  const DONG = /có chuyện|Thư phòng/, toi = async (ten, ngay, i, anh) => { if (ngay) { await qua(ngay - 1); const d = await dong(); kiem(`${ten}: thiếu một ngày thì chưa mở`, !d.some((x) => DONG.test(x)), d); await qua(1.1); } else await sleep(900); const d = (await dong()).filter((x) => DONG.test(x)); kiem(`${ten}: có đúng một dòng`, d.length === 1 && d[0].includes(ten), d); await bam(ten); return di(i, anh); };
  const la = (ten, r, chu) => kiem(ten, loi(r) === chu && gon(r), r);
  const i = process.env.PHAN === '2' ? 1 : 0, a = i ? undefined : (t) => t;
  const tuVi = async (cg, t) => { await chay((cg, t) => { window.tuTien.game.act((c) => { c.run.nhanVat.canhGioi = cg; c.run.nhanVat.tieuCanhGioi = t; return 'khong_tick'; }); }, cg, t); await sleep(700); }, coChuyen = async () => (await dong()).filter((x) => DONG.test(x));
  await tuVi(2, 3); await qua(59); kiem('đủ cảnh giới mà thiếu ngày: chưa mở', !(await coChuyen()).length, await coChuyen());
  if (i) { const nghe = []; for (let n = 0; n < 4; n++) { await sleep(500); await bam('Thăm Mộ'); await sleep(200); nghe.push(loi(await di(0))); } kiem('đủ cảnh giới, còn chờ ngày: bốn câu đuổi cũ, không nhắc cảnh giới', new Set(nghe).size === 4 && nghe.every((x) => x.includes('|td:') && !x.includes('Đại viên mãn')), nghe); }
  await tuVi(2, 2); await qua(400); let d = await dong(); kiem('Trúc Cơ Hậu kỳ, đủ ngày: chưa mở, vẫn thăm được', !d.some((x) => DONG.test(x)) && d.some((x) => x.includes('Thăm Mộ')), d);
  await tuVi(1, 3); kiem('Luyện Khí Đại viên mãn: chưa mở', !(await coChuyen()).length, await coChuyen());
  if (i) await tuVi(3, 0); else await tuVi(2, 3); await qua(1); d = await dong(); kiem(i ? 'Kết Đan Sơ kỳ: mở' : 'Trúc Cơ Đại viên mãn: mở', d.filter((x) => DONG.test(x)).length === 1 && d.some((x) => x.includes('Đêm cửa mở')) && !d.some((x) => x.includes('Thăm Mộ')), d);
  kiem('trước đó cô không tự mở cảnh', !(await chay(() => !!document.querySelector('.sn-hop'))));
  await bam('Đêm cửa mở');
  const NGOC = 'ta:(Miếng ngọc này… là thứ đại trưởng lão đang tìm.)', r = await di(i, a?.('dc') ?? 'doi');
  la('DC', r, 'tranh:Cửa vẫn khóa. Sương trắng tràn ra từ khe cửa, dày hơn lần trước.|ta:Tình trạng của sư tỷ sao rồi?|td:Đừng vào! Ta cần thêm thời gian… Ngươi đừng vào!|' + (i ? 'td:…' : 'tranh:Bạn đẩy cửa. Bão tuyết ập vào mặt, bạn lần từng bước.|tranh:Cô co người trong góc, môi tái nhợt.|td:Ta đã bảo đừng vào…|ta:Tỷ uống đi. Uống xong rồi hẵng mắng.|td:…Ôn Dương Đan? Ngươi lấy đâu ra?|ta:Có người mua cho tỷ.|tranh:Gió lặng dần. Trên cổ cô có một miếng ngọc, lúc sáng lúc tắt.|' + NGOC + '|td:…Sao ngươi không bao giờ chịu nghe lời ta?'));
  const AN = i ? [1, 1, 1] : [1, 1, 0, 0, 0, 0, 0, 0]; kiem('ngoài cửa chỉ nghe tiếng, vào phòng mới thấy cô', JSON.stringify(r.filter((x) => 'an' in x).map((x) => +x.an)) === JSON.stringify(AN), r.map((x) => [x.k, x.an]));
  kiem('ghi đúng nút', (await xong()).DC === i, await xong()); await qua(1); d = await dong();
  if (i) {
    kiem('chịu đợi: vẫn thăm được, chưa có chuyện', !d.some((x) => DONG.test(x)) && d.some((x) => x.includes('Thăm Mộ')), d);
    await bam('Thăm Mộ'); la('tới thăm: cô đáp qua cửa', await di(0, 'cho'), 'tranh:Cửa vẫn khóa. Bạn gõ nhẹ, đứng đợi.|td:Vẫn chưa được.');
    la('DC2', await toi('Cửa tự mở', 182, 0, 'ra'), 'tranh:Sáng sớm, cửa phòng mở. Cô đứng ở bậc cửa, gầy đi nhiều.|td:Ta ra rồi.|ta:Sáu tháng. Tỷ có biết ta đợi bao lâu không?|td:Biết. Ngày nào ta cũng nghe tiếng bước chân ngươi.|tranh:Gió hất mái tóc cô sang bên. Trên cổ cô, một miếng ngọc sáng lên, rồi mờ đi.|' + NGOC);
    kiem('DC2 ghi vào kiếp', (await xong()).DC2 === 0, await xong()); await sleep(900); d = await dong(); kiem('cô ra rồi: không còn dòng Thăm, không diễn lại', !d.some((x) => DONG.test(x) || x.includes('Thăm Mộ')), d);
  } else {
    kiem('xong cảnh: không diễn lại, dòng Thăm ghi là cô đang ngủ', !d.some((x) => DONG.test(x)) && d.some((x) => x.includes('Cô đang ngủ')), d);
    la('tới thăm: cô đang ngủ', await mo('ngu', 0, a?.('ngu')), 'tranh:Cửa không còn khóa nữa. Bên trong, cô đang ngủ rất say.'); kiem('cảnh nhỏ không ghi vào kiếp', (await xong()).ngu === undefined);
  }
  const HAI = (n) => 'tranh:Sân luyện kiếm, sáng sớm. Cô tra kiếm vào vỏ, đi về phía bạn, rồi dừng lại.|ta:(Hai bước. Trước giờ tỷ ấy luôn đứng cách ba bước.)|' + (i ? 'td:Sáu tháng đó, sao ngươi không hỏi ta câu nào?|ta:Tỷ bảo đợi thì ta đợi.|td:…Ngốc. Có lúc ta đã mong ngươi gõ cửa thêm một lần.' : 'td:Viên đan đó đắt lắm, đúng không?|ta:Tỷ khỏe là được.|td:Lần sau ta bảo đừng vào thì đừng vào.|ta:Lần sau ta vẫn vào.') + '|td:Nhìn gì? Có gì muốn nói thì nói đi.|' + (n ? 'td:Không có gì thì luyện kiếm đi.' : 'td:…Ngươi đếm sai rồi.|ta:Vậy để ta đếm lại. Một, hai…|td:Không được đếm.') + '|tranh:Cô quay đi luyện kiếm tiếp. Suốt buổi sáng, khoảng cách ấy vẫn là hai bước.';
  la('TD6', await toi('Hai bước', i ? 31 : 30, i, 'hai'), HAI(i)); kiem('TD6 ghi đúng nút, ngả đưa đan không có DC2', (await xong()).TD6 === i && (await xong()).DC2 === (i ? 0 : undefined), await xong());
  await sleep(900); d = await dong(); kiem('sau Hai bước: không diễn lại, không có dòng Thăm', !d.some((x) => DONG.test(x) || x.includes('Thăm Mộ')), d); la('TD6 nút còn lại', await mo('TD6', 1 - i), HAI(1 - i));
  const g = await chay(() => ({ loi: window.tuTien.state().error ?? null, dev: window.tuTien.state().run.devUsed ?? null })); kiem('không lỗi, không cờ Dev', !g.loi && !g.dev, g);
  console.log(hong ? `HỎNG ${hong}` : 'TẤT CẢ ĐẠT');
};
