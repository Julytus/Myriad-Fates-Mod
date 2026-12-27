// Chương 5: những ngày Khuynh Thành ở lại, rồi chuyện của Tuyết Dao mở lại (từ DC). Cách viết một bước: đầu index.js.
export default {
  // Bỏ cảnh 5.1 Lời ghi giả (Julytus chốt 25/12/2026).
  KT5: {
    ten: 'Áo hồng', ai: 'kt', sau: 'KT3', nghi: 30 / 365,
    buoc: [
      { noi: ['kt', 'Nhìn gì? Tiện tay lấy đại thôi.', 'kt_5a'], zh: '看什么？随手拿的罢了。' },
      { noi: ['hau', 'Đại trưởng lão đứng trước gương cả buổi sáng rồi ạ.'] },
      { noi: ['kt', '…Lui ra.', 'kt_5b'], zh: '……你，退下。' },
      { hoi: [
        { ma: 0, chu: 'Đẹp lắm. Ta quên mất mình tới làm gì rồi.', than: 1, roi: [
          { noi: ['kt', '…Dẻo miệng.', 'kt_5c'], zh: '……油嘴滑舌。' },
          { ta: 'Trà tràn rồi kìa.' },
          { noi: ['kt', 'Ta biết.', 'kt_5d'], zh: '我知道。' },
        ] },
        { ma: 1, chu: 'Sao hôm nay người mặc khác?', roi: [{ noi: ['kt', 'Áo kia đem giặt.', 'kt_5e'], zh: '那件，拿去洗了。' }] },
      ] },
      { ta: 'Nghe quản sự nói, các đệ tử sắp khỏi cả rồi.' },
      { noi: ['kt', 'Hắn thì biết gì. Còn phải chữa lâu.'] },
      // Lời hẹn dẫn sang HD: bà xuống thành trước (Julytus chốt 27/12/2026)
      { noi: ['kt', 'Tháng sau, {thanh} có hội đèn.'] },
      { ta: 'Người muốn đi à?' },
      { noi: ['kt', 'Ta thiếu người xách đồ.'] },
      { noi: ['kt', 'Ta xuống trước. Ngươi liệu mà tới.'] },
    ],
  },
  HD: {
    ten: 'Hội đèn', ai: 'kt', sau: 'KT5', nghi: 30 / 365, noi_o: 'thanh', // chính là thành hai mươi năm trước: tên trên đèn là tên người chết năm ấy, để dành cho cảnh Cuốn sổ tên
    buoc: [
      { tranh: 'hd_a', ke: 'Đêm hội đèn, cả {thanh} đổ ra đường. Bà trùm mũ kín, chỉ để lộ đôi mắt.', nut: 'Đi cùng bà' },
      { noi: ['kt', 'Đi sát vào. Lạc thì ta không đi tìm đâu.', 'kt_hd'], zh: '跟紧些。走丢了，我可不去找你。' },
      { ta: 'Người chưa đi hội đèn bao giờ sao?' },
      { noi: ['kt', 'Hai mươi năm rồi không đi. Ta tới đâu, người ta dẹp hàng tới đó.'] },
      { ta: 'Sao họ phải dẹp hàng?' },
      { noi: ['kt', 'Chắc tại ta đẹp quá, khách quên trả tiền.'] }, // bà lảng đi, không nói vì hàn khí (Julytus chốt 27/12/2026)
      { hoi: [
        { ma: 0, chu: '(Mua cho bà một xiên hồ lô)', than: 1, roi: [
          { noi: ['kt', 'Ta có phải trẻ con đâu.'] },
          { ta: 'Đóng băng mất rồi. Để ta mua xiên khác.' },
          { noi: ['kt', 'Không cần. Cứng một chút thôi, vẫn ngọt.'] },
        ] },
        { ma: 1, chu: 'Vậy hôm nay đi bù cho đủ.', roi: [{ noi: ['kt', 'Khẩu khí lớn nhỉ. Vậy ngươi trả tiền.'] }] },
      ] },
      { ta: 'Sao người mua nhiều đèn thế?' },
      { noi: ['kt', 'Cầm giùm ta. Còn phải viết tên nữa.'] },
      { tranh: 'hd_b', ke: 'Bên bờ sông, bà viết lên mỗi chiếc đèn một cái tên. Không chiếc nào có tên bà.', nut: 'Ngồi xuống cạnh bà' },
      { ta: 'Họ là ai vậy?' },
      { noi: ['kt', 'Người quen cũ.'] },
      { tranh: 'hd_c', ke: 'Đèn trôi xa dần, nhỏ như sao. Bà nhìn theo tới khi chiếc cuối cùng khuất hẳn.', nut: 'Đứng cùng bà' },
      { noi: ['kt', 'Năm sau, nếu ngươi rảnh… Thôi, không có gì. Về đi.'] },
    ],
  },
  KT6: {
    ten: 'Ván cờ bỏ dở', ai: 'kt', sau: 'HD', nghi: 30 / 365, qua: 'dan',
    buoc: [
      { noi: ['kt', 'Lại đây, đánh với ta một ván.', 'kt_6f'], zh: '过来，陪我下一盘。' },
      { ta: 'Đệ tử cuối cùng khỏi từ nửa tháng trước rồi. Sao người còn chưa về?' },
      { noi: ['kt', 'Vậy sao? Chắc ta nhớ nhầm.'] },
      { tranh: 'kt6', ke: 'Bà chỉ còn một nước là thắng. Bà cầm quân cờ lên, rồi lại đặt vào hộp.', nut: 'Nhìn bà' },
      { noi: ['kt', 'Muộn rồi. Hôm khác đánh tiếp.', 'kt_6b'], zh: '不早了。改天，再接着下吧。' },
      { hoi: [
        { ma: 0, chu: 'Vậy mồng ba tháng sau. Ta mang trà tới.', than: 1, roi: [
          { noi: ['kt', 'Mồng ba…', 'kt_6c'], zh: '初三……' },
          { noi: ['kt', 'Được. Không được tới muộn.', 'kt_6d'], zh: '好。不许来晚。' },
        ] },
        { ma: 1, chu: 'Còn một nước nữa thôi, người đánh nốt đi.', roi: [{ noi: ['kt', 'Ngươi đúng là không hiểu gì cả.', 'kt_6e'], zh: '你啊，真是什么都不懂。' }] },
      ] },
      { noi: ['kt', 'Này, ăn đi. Ta để lâu quá, sắp hỏng rồi.'] },
      { ta: '({qua}… Còn mới nguyên, đâu có sắp hỏng.)', tham: 1 },
    ],
  },
  DG: {
    ten: 'Đấu giá', ai: 'kt', sau: 'KT6', nghi: 30 / 365, // từ đây người chơi giữ một viên Ôn Dương Đan (chỉ trong truyện, không thành vật phẩm), để dành cho một lần sư tỷ phát bệnh (Julytus chốt 25/12/2026)
    buoc: [
      { noi: ['kt', 'Ngày nào cũng trà với cờ. Chán.', 'kt_dg'], zh: '天天不是喝茶，就是下棋。没意思。' },
      { ta: 'Vậy người đi dạo với ta một lát nhé?' },
      { noi: ['kt', 'Đi đâu?'] },
      { ta: 'Xuống thành. Đi tới khi nào người hết chán thì về.' },
      { noi: ['kt', '…Đợi ta lấy mũ.'] },
      { tranh: 'dg_a', ke: 'Vừa vào thành đã nghe tiếng rao. Hôm nay có buổi đấu giá.', nut: 'Vào xem' },
      { tranh: 'dg_b', ke: 'Món cuối cùng là một viên đan đỏ sẫm. Đứng tận cuối phòng vẫn thấy hơi ấm.', nut: 'Hỏi bà' },
      { noi: ['kt', 'Ôn Dương Đan. Lúc hàn khí bộc phát, uống một viên là cầm cự được một lúc.'] },
      { ta: 'Vậy sư tỷ dùng được rồi! Ta phải lấy nó về cho tỷ ấy.' },
      { noi: ['kt', '…Ta còn tưởng ngươi muốn tặng cho ta.'] },
      { hoi: [
        { ma: 0, chu: 'Nếu có hai viên, viên kia là của người.', than: 1, roi: [{ noi: ['kt', 'Có một viên thôi. Khéo nói cũng vô ích.'] }] },
        { ma: 1, chu: 'Người cũng cần nó sao?', roi: [{ noi: ['kt', 'Ai thèm. Lo mà ra giá đi.'] }] },
      ] },
      { tranh: 'dg_c', ke: 'Bạn hô giá ba lần. Tới lần thứ tư, số linh thạch mang theo không còn đủ nữa.', nut: 'Hạ tay xuống' },
      { noi: ['kt', 'Xì. Có bấy nhiêu mà cũng đòi đấu giá.'] },
      { noi: ['kt', 'Giá vừa rồi, ta trả gấp đôi.'] },
      { tranh: 'dg_d', ke: 'Bà dúi hộp thuốc vào tay bạn, mặt quay đi chỗ khác. Bạn ngại ngùng cầm lấy.', nut: 'Cất vào túi' },
      { noi: ['kt', 'Đấy, ngươi làm gì thì làm.'] },
    ],
  },
  KT4: {
    ten: 'Chén trà rơi', ai: 'kt', sau: 'DG', nghi: 30 / 365, du_than: 3, // chưa đủ thân thì bỏ qua luôn (Julytus chốt 25/12/2026)
    buoc: [
      { ta: 'Chén vỡ rồi. Tay người sao vậy?' },
      { noi: ['kt', 'Trượt tay thôi.', 'kt_4a'], zh: '手滑了而已。' },
      { hoi: [
        { ma: 0, chu: '(Cầm lấy tay bà)', than: 1, roi: [
          { tranh: 'kt4', ke: 'Mấy ngón tay bà cứng đờ, không gập lại được.', nut: 'Ủ trong tay mình' },
          { noi: ['kt', 'Buông ra. Ngươi cũng bị lạnh đấy.', 'kt_4b'], zh: '放开。你也会冻着的。' },
          { ta: 'Ta biết.' },
          { noi: ['kt', 'Đừng kể với ai. Người ta sợ ta thì ta quen rồi. Còn như thế này… ta chưa quen.', 'kt_4c'], zh: '别跟人说。别人怕我，我习惯了。可这样……我还没习惯。' },
        ] },
        { ma: 1, chu: '(Cúi xuống nhặt mảnh chén)', roi: [{ noi: ['kt', 'Để đó. Lát nữa có người dọn.', 'kt_4d'], zh: '放着吧。一会儿有人收拾。' }] },
      ] },
    ],
  },
  CT: {
    ten: 'Chén trà còn ấm', ai: 'kt', sau: 'KT4', nghi: 30 / 365, // chưa đủ thân thì bỏ qua KT4, cảnh này mở hai tháng sau DG. Xong cảnh thì bà về tông bên (ma/hanh_dong.js)
    buoc: [
      { tranh: 'ct_a', ke: 'Sáng sớm, biệt viện đã dọn trống. Trên bàn chỉ còn lò than và hai chén trà.', nut: 'Bước vào' },
      { noi: ['kt', 'Tới rồi à. Hôm nay để ta pha trà.', 'kt_ct'], zh: '来了？今天的茶，我来泡。' },
      { ta: 'Người định đi sao?' },
      { noi: ['kt', 'Tông môn có chuyện, gửi thư gọi ta ba lần rồi. Không về không được.'] },
      { ta: 'Còn chuyện gặp sư tỷ ta…' },
      { noi: ['kt', 'Cô bé chưa muốn gặp ai thì thôi, ta không ép nữa. Ngươi chăm nó cho tốt.'] },
      { noi: ['kt', 'Đã rất lâu rồi mới có người bầu bạn cùng ta. Những ngày ở đây, ta rất vui.'] },
      { hoi: [
        { ma: 0, chu: 'Khi nào người quay lại?', than: 1, roi: [
          { noi: ['kt', 'Khi nào ngươi thèm trà ta pha.'] },
          { ta: 'Vậy mai người phải quay lại rồi.' },
          { noi: ['kt', '…Khéo nói.'] },
        ] },
        { ma: 1, chu: 'Đường xa, người bảo trọng.', roi: [{ noi: ['kt', 'Chỉ vậy thôi à? …Ừ. Ngươi cũng vậy.'] }] },
      ] },
      // công pháp có sẵn của game, chọn theo người chơi (ma/tang.js), vào túi ngay khi chọn nút ở trên (Julytus chốt 25/12/2026)
      { noi: ['kt', 'Còn cái này, cho ngươi.'] },
      { tranh: 'ct_c', ke: 'Bà đặt lên bàn một cuốn công pháp. Ngoài bìa đề “{cong_phap}”.', nut: 'Cầm lên xem' },
      { ta: 'Quý quá, ta không dám nhận.' },
      { noi: ['kt', 'Ta chọn mất ba đêm mới được cuốn hợp với linh căn của ngươi đấy.'] },
      { noi: ['kt', 'Cầm lấy. Ở đây ai cũng tránh ta, chỉ có ngươi ngày nào cũng tới.'] },
      { noi: ['kt', 'Câu hỏi hôm nay, ta để dành. Lần sau gặp, ngươi phải trả lời thật.'] },
      { tranh: 'ct_b', ke: 'Bà đi rồi. Chén trà bà để lại cho bạn, lần đầu tiên vẫn còn ấm.', nut: 'Uống hết' },
    ],
  },
  // Nửa sau chương 5, chuyện của Tuyết Dao mở lại: người chơi phải từ Trúc Cơ Đại viên mãn trở lên (Julytus chốt 26/12/2026)
  DC: { // nút 0 dùng viên Ôn Dương Đan của DG, nút 1 thì còn giữ (xong.DC === 1 là còn đan). Không cho hai người nắm tay: để dành cho lời hẹn ở TD9
    ten: 'Đêm cửa mở', ai: 'td', sau: 'CT', nghi: 2 / 12, canh_gioi: 2, tieu: 3,
    buoc: [
      { tranh: 'td5a', ke: 'Cửa vẫn khóa. Sương trắng tràn ra từ khe cửa, dày hơn lần trước.', nut: 'Lại gần' },
      { ta: 'Tình trạng của sư tỷ sao rồi?', an: 1 },
      { noi: ['td', 'Đừng vào! Ta cần thêm thời gian… Ngươi đừng vào!', 'td_dc'], an: 1, zh: '别进来！我还需要时间……你别进来！', cach: '年轻女子，隔着门用尽力气大喊，声嘶力竭，痛苦喘息，声音发颤' },
      { an: 1, hoi: [
        { ma: 0, chu: '(Vẫn tiến vào, đưa đan cho cô)', than: 1, roi: [
          { tranh: 'dc_b', ke: 'Bạn đẩy cửa. Bão tuyết ập vào mặt, bạn lần từng bước.', nut: 'Đi tiếp' },
          { tranh: 'td5d', ke: 'Cô co người trong góc, môi tái nhợt.', nut: 'Lại gần' },
          { noi: ['td', 'Ta đã bảo đừng vào…'] },
          { ta: 'Tỷ uống đi. Uống xong rồi hẵng mắng.' },
          { noi: ['td', '…Ôn Dương Đan? Ngươi lấy đâu ra?'] },
          { ta: 'Có người mua cho tỷ.' },
          { tranh: 'dc_c', ke: 'Gió lặng dần. Trên cổ cô có một miếng ngọc, lúc sáng lúc tắt.', nut: 'Nhìn kỹ' },
          { ta: '(Miếng ngọc này… là thứ đại trưởng lão đang tìm.)', tham: 1 },
          { noi: ['td', '…Sao ngươi không bao giờ chịu nghe lời ta?'] },
        ] },
        { ma: 1, chu: 'Được. Ta đợi tỷ.', roi: [{ noi: ['td', '…'], an: 1 }] },
      ] },
    ],
  },
  DC2: { // chỉ có khi ở DC đã chịu đợi: sáu tháng sau cô tự ra
    ten: 'Cửa tự mở', ai: 'td', sau: 'DC', neu: ['DC', 1], nghi: 6 / 12,
    buoc: [
      { tranh: 'dc_d', ke: 'Sáng sớm, cửa phòng mở. Cô đứng ở bậc cửa, gầy đi nhiều.', nut: 'Bước tới' },
      { noi: ['td', 'Ta ra rồi.', 'td_dc2'], zh: '我出来了。', cach: '年轻女子，声音清冷，虚弱但平静，带一点温柔' },
      { ta: 'Sáu tháng. Tỷ có biết ta đợi bao lâu không?' },
      { noi: ['td', 'Biết. Ngày nào ta cũng nghe tiếng bước chân ngươi.'] },
      { tranh: 'dc_c', ke: 'Gió hất mái tóc cô sang bên. Trên cổ cô, một miếng ngọc sáng lên, rồi mờ đi.', nut: 'Nhìn kỹ' },
      { ta: '(Miếng ngọc này… là thứ đại trưởng lão đang tìm.)', tham: 1 },
    ],
  },
  TD6: { // một tháng sau DC (đã đưa đan) hoặc sau DC2 (đã đợi). Người chơi biết miếng ngọc mà chưa nói ra. Vẫn chưa nắm tay
    ten: 'Hai bước', ai: 'td', sau: 'DC2', nghi: 1 / 12,
    buoc: [
      { tranh: 'td6a', ke: 'Sân luyện kiếm, sáng sớm. Cô tra kiếm vào vỏ, đi về phía bạn, rồi dừng lại.', nut: 'Nhìn cô' },
      { ta: '(Hai bước. Trước giờ tỷ ấy luôn đứng cách ba bước.)', tham: 1 },
      { neu: ['DC', 0], noi: ['td', 'Viên đan đó đắt lắm, đúng không?', 'td_6a'], zh: '那颗丹药，很贵吧？', cach: '年轻女子，声音清冷，平静，略带关心' },
      { neu: ['DC', 0], ta: 'Tỷ khỏe là được.' },
      { neu: ['DC', 0], noi: ['td', 'Lần sau ta bảo đừng vào thì đừng vào.'] },
      { neu: ['DC', 0], ta: 'Lần sau ta vẫn vào.' },
      { neu: ['DC', 1], noi: ['td', 'Sáu tháng đó, sao ngươi không hỏi ta câu nào?', 'td_6b'], zh: '那六个月，你怎么一句都没问过我？', cach: '年轻女子，声音清冷，平静，略带委屈' },
      { neu: ['DC', 1], ta: 'Tỷ bảo đợi thì ta đợi.' },
      { neu: ['DC', 1], noi: ['td', '…Ngốc. Có lúc ta đã mong ngươi gõ cửa thêm một lần.'] },
      { noi: ['td', 'Nhìn gì? Có gì muốn nói thì nói đi.'] },
      { hoi: [
        { ma: 0, chu: 'Tỷ đứng gần hơn rồi.', than: 1, roi: [
          { noi: ['td', '…Ngươi đếm sai rồi.'] },
          { ta: 'Vậy để ta đếm lại. Một, hai…' },
          { noi: ['td', 'Không được đếm.'] },
        ] },
        { ma: 1, chu: '(Giả vờ không để ý)', roi: [{ noi: ['td', 'Không có gì thì luyện kiếm đi.'] }] },
      ] },
      { tranh: 'td6b', ke: 'Cô quay đi luyện kiếm tiếp. Suốt buổi sáng, khoảng cách ấy vẫn là hai bước.', nut: 'Luyện cùng cô' },
    ],
  },
};
