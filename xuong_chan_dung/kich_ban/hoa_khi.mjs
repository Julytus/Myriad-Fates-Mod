// Kịch bản: ba người của truyện không đánh nhau với người chơi. Nút đánh trên thẻ bị giấu, người khác vẫn có; tranh cơ duyên bốc trúng họ thì đổi sang người lạ; đã thành thù và đang bị đuổi thì gỡ; đang giữa sự kiện thì chờ; Tỉ thí vẫn mở.
export default async ({ chay, sleep }) => {
  let hong = 0; const kiem = (t, ok, x) => { if (!ok) hong++; console.log(ok ? 'đạt' : 'HỎNG', t, ok ? '' : JSON.stringify(x)); };
  const doi = async (f, ms = 9000, ...a) => { for (const h = Date.now() + ms; Date.now() < h; await sleep(80)) { const v = await chay(f, ...a).catch(() => 0); if (v) return v; } };
  await chay(() => { const t = window.tuTien, g = t.game, w = g.env.world, s = w.slots.find((s) => !s.an && w.info(s.id).diaDanh?.loai === 'tong_mon').id;
    window.D = { act: (f) => g.act((c) => { f(c, c.run); return 'khong_tick'; }), id: (k) => t.state().run.modData.song_nguyet[k], n: (k) => t.state().run.npc[window.D.id(k)] };
    window.D.act((c, r) => { t.src['core/progress/tong_mon'].vaoTongMon(c, s, 1); r.viTri = r.oNoi = s; r.nhanVat.canhGioi = 2; r.nhanVat.tuoi = 25; }); });
  await doi(() => document.querySelector('.sn-hop')?.dataset.canh === '1.1'); await sleep(300); await chay(() => document.querySelector('.sn-dong')?.click());
  await chay(() => { for (const sk of ['1.1', '2.1']) window.tuTien.game.modAction('song_nguyet', 'xong', { sk, chon: 0 }); }); await sleep(1700);

  let x = await chay(() => { const t = window.tuTien, g = t.game, D = window.D, goc = t.src['core/character/confront'].confrontCard; D.act((c, r) => { for (const k of ['td', 'mo']) delete r.npc[r.modData.song_nguyet[k]].chuaGap; });
    const noi = (id) => ({ kind: 'npc', id, slot: t.state().run.oNoi }), c = g.readCtx(), r = t.state().run, khac = Object.keys(r.npc).find((id) => !Object.values(r.modData.song_nguyet).includes(id) && r.npc[id].song && goc(c, noi(id)));
    return { goc: Object.keys(goc(c, noi(D.id('td'))) ?? {}), nut: g.confrontCard(noi(D.id('td'))) ?? null, mo: g.confrontCard(noi(D.id('mo'))) ?? null, khac: khac && Object.keys(g.confrontCard(noi(khac)) ?? {}), the: !!g.personCard(noi(D.id('td'))),
      goi: ['startDuel', 'strike', 'threaten', 'drainPerson'].map((h) => g[h](noi(D.id('td')), 'purse') ?? null), dang: t.state().run.active ?? null, tran: t.state().run.tran ?? null }; });
  kiem('game vốn có nút đánh Tuyết Dao, mod giấu hết, thẻ vẫn mở', x.goc.length > 0 && x.nut === null && x.mo === null && x.the, x); kiem('NPC khác vẫn còn nút đánh', x.khac?.length > 0, x); kiem('gọi thẳng cũng không đánh được', x.goi.every((v) => v === null) && !x.dang && !x.tran, x);

  const tranh = (ai, mode) => chay(({ ai, mode }) => { const t = window.tuTien, S = t.src, g = t.game; let ra; const id = ai ? window.D.id(ai) : Object.keys(t.state().run.npc).find((k) => t.state().run.npc[k].song && !Object.values(t.state().run.modData.song_nguyet).includes(k));
    window.D.act((c, r) => { const E = S['core/encounter/encounter'], ma = [...c.content.encounters.values()].find((e) => JSON.stringify(e.choices ?? '').includes('tranh_co_duyen')).id;
      const enc = { id: ma, slot: r.viTri, vars: {}, nodeFlags: {}, pending: [{ add_item: { id: 'item.hoi_xuan_dan', so_luong: 1 } }], waiting: { kind: 'rival_open', data: { mode, pick: { id, linked: true } } } }; r.active = enc; c.enc = enc; E.settle(c, enc); ra = { id, thu: enc.rival?.npc ?? null, cho: enc.waiting ?? null }; delete r.active; delete c.enc; });
    return { ...ra, td: Object.values(t.state().run.modData.song_nguyet).includes(ra.thu), loi: t.state().error ?? null }; }, { ai, mode });
  for (const mode of ['event', 'dungeon']) { for (const ai of ['td', 'mo']) { x = await tranh(ai, mode); kiem(`tranh đoạt (${mode}) bốc trúng ${ai}: đối thủ là người khác`, x.thu && !x.td && !x.cho && !x.loi, x); } x = await tranh(null, mode); kiem(`tranh đoạt (${mode}) bốc trúng người khác: giữ nguyên người ấy`, x.thu === x.id && !x.loi, x); }

  await sleep(1700); await chay(() => { const t = window.tuTien; window.D.act((c, r) => { const id = window.D.id('td'), S = t.src; S['core/encounter/rival'].turnFoe(c, id); r.npc[id].avenge = { hunt: true, year: r.nam }; r.npc[id].trip = { to: r.viTri, until: r.nam + 3, kind: 'tham' }; r.truyDuoi = { enemyId: id, ten: 'x', lan: 3, den: r.nam + 5 }; const cho = c.world.slots.find((s) => !s.an && s.id !== r.viTri && !r.nodes[s.id]?.encounter).id; window.cho = cho; r.nodes[cho] = { slot: cho, encounter: 'ev.oan_cho_ngoai_cua', vars: { doi_tuong: id } }; r.active = { id: 'ev.ngo_y', slot: r.viTri, vars: {}, nodeFlags: {} }; window.lucThu = r.npc[id].danhPhan; }); });
  await sleep(500); const xem = () => chay(() => { const r = window.tuTien.state().run, n = window.D.n('td'); return { luc: window.lucThu, bac: n.danhPhan, hao: n.haoCam, avenge: n.avenge ?? null, trip: n.trip ?? null, duoi: r.truyDuoi ?? null, nut: r.nodes[window.cho]?.encounter ?? null, loi: window.tuTien.state().error ?? null }; });
  x = await xem(); kiem('đang giữa sự kiện: chưa đụng tới', x.luc === 'ke_thu' && x.bac === 'ke_thu' && x.duoi, x);
  await sleep(1300); await chay(() => window.D.act((c, r) => { delete r.active; })); await sleep(900); x = await xem();
  kiem('kiếp đã lỡ thành thù: về Quen biết, thôi truy đuổi, thôi trả thù', x.bac === 'quen_biet' && x.hao >= 0 && !x.avenge && !x.trip && !x.duoi && !x.nut && !x.loi, x);
  x = await chay(async () => { const id = Object.keys(window.tuTien.state().run.npc).find((k) => window.tuTien.state().run.npc[k].song && !Object.values(window.tuTien.state().run.modData.song_nguyet).includes(k)); window.D.act((c, r) => { window.tuTien.src['core/encounter/rival'].turnFoe(c, id); r.truyDuoi = { enemyId: id, ten: 'x', lan: 3, den: r.nam + 5 }; }); await new Promise((k) => setTimeout(k, 1900)); window.D.act(() => {}); await new Promise((k) => setTimeout(k, 500)); const r = window.tuTien.state().run; return { bac: r.npc[id].danhPhan, duoi: !!r.truyDuoi }; });
  kiem('NPC khác thành thù và truy đuổi như luật của game', x.bac !== 'quen_biet' && x.duoi, x);
  x = await chay(async () => { const t = window.tuTien; try { const p = await t.pvp.openRoom({ role: 'host', transport: { send() {}, onMessage() {}, onClose() {}, close() {} } }); const s = p.status; p.leave(); return s; } catch (e) { return e.message; } }); kiem('Tỉ thí với bạn bè vẫn mở', x === 'room', x);
  console.log(hong ? `${hong} CHỖ HỎNG` : 'TẤT CẢ ĐẠT');
};
