// Kỉ niệm: giữa Hai bước (TD6) và Lời khẩn cầu, xen kẽ hai người, cảnh nào cũng cách cảnh trước một tới hai tháng (Julytus chốt 26/12/2026). Danh sách mười một cảnh: cot_truyen/GHI_CHU_TIEP_TUC.md. Cách viết một bước: đầu index.js.
// Hai người vẫn cách nhau hai bước, chưa nắm tay: để dành cho TD9.
export default {
  XN: { // que kẹo cô cất mãi không ăn: để dành cho sau này
    ten: 'Xuống núi', ai: 'td', sau: 'TD6', nghi: 1 / 12,
    buoc: [
      { noi: ['td', 'Hôm nay ngươi rảnh không? …Ta muốn xuống núi. Không có nhiệm vụ gì cả.', 'td_xn'], zh: '你今天有空吗？……我想下山走走。没有任务。', cach: '年轻女子，声音清冷，有些犹豫，略带期待' },
      { tranh: 'xn_a', ke: 'Chợ đông nghịt. Cô dừng rất lâu trước hàng kẹo hồ lô.', nut: 'Dừng lại cùng cô' },
      { ta: 'Tỷ thích à?' },
      { noi: ['td', 'Không. Ta nhìn thôi.'] },
      { hoi: [
        { ma: 0, chu: '(Mua hai xiên, đưa cô một)', than: 1, roi: [
          { noi: ['td', 'Ta đã bảo không thích. …Đưa đây.'] },
          { tranh: 'xn_b', ke: 'Tối về, cô giấu vội xiên hồ lô còn nguyên ra sau lưng.', nut: 'Nhìn theo' },
        ] },
        { ma: 1, chu: 'Vậy mình đi tiếp.', roi: [
          { noi: ['td', '…Ừm. Đi chậm thôi.'] },
          { tranh: 'xn_b', ke: 'Tối về, cô giấu vội một xiên hồ lô ra sau lưng. Không biết cô quay lại mua từ lúc nào.', nut: 'Nhìn theo' },
        ] },
      ] },
      { ta: 'Tỷ giấu gì đấy?' },
      { noi: ['td', 'Không có gì. Về ngủ đi.'] },
    ],
  },
  TB: { // tên tông của Khuynh Thành do game chọn mỗi kiếp mỗi khác: luôn viết {tong_kt}
    ten: 'Lá thư một dòng', ai: 'td', sau: 'XN', nghi: 1 / 12,
    buoc: [
      { noi: ['td', 'Có thư của ngươi. Gửi từ {tong_kt}.', 'td_tb'], zh: '有你的信。从外宗寄来的。', cach: '年轻女子，声音清冷，故作平淡' },
      { tranh: 'tb_a', ke: 'Một gói trà, một tờ giấy, đúng một dòng: “Còn sống không?”', nut: 'Cất thư đi' },
      { noi: ['td', 'Bà ấy hay viết cho ngươi lắm à?'] },
      { hoi: [
        { ma: 0, chu: 'Lần đầu đấy.', roi: [{ noi: ['td', 'Lần đầu mà gửi nhiều trà thế.'] }] },
        { ma: 1, chu: 'Tỷ uống cùng ta nhé?', than: 1, roi: [{ noi: ['td', '…Một chén thôi.'] }] },
      ] },
      { noi: ['td', 'Người ta hỏi thì phải trả lời. Ngươi đi đi. …Nhớ về sớm.'] },
    ],
  },
  CD: { // câu hỏi bà để dành ở CT; mở ở tông của bà, bản đồ có dấu
    ten: 'Câu để dành', ai: 'kt', sau: 'TB', nghi: 1 / 12,
    buoc: [
      { tranh: 'cd_a', ke: 'Đệ tử canh cổng nhìn bạn như nhìn người đi nhầm đường. Lâu lắm rồi không ai tới thăm bà.', nut: 'Đi vào' },
      { noi: ['kt', 'Hóa ra còn sống. Vậy mà không biết viết thư lại.', 'kt_cd'], zh: '原来还活着。也不知道回封信。' },
      { ta: 'Ta mang câu trả lời tới tận nơi.' },
      { noi: ['kt', 'Vậy ta hỏi câu để dành. Ngươi tới vì trà, hay vì ta? Phải trả lời thật.'] },
      { hoi: [
        { ma: 0, chu: 'Vì người.', than: 1, roi: [{ noi: ['kt', '…Câu này ta chưa nghĩ sẵn phải đáp thế nào.'] }] },
        { ma: 1, chu: 'Vì trà.', roi: [{ noi: ['kt', 'Thật thà quá cũng đáng ghét. Uống đi.'] }] },
      ] },
      { tranh: 'cd_b', ke: 'Trên bàn đã bày sẵn hai chén. Chén thứ hai không dính một hạt bụi.', nut: 'Ngồi xuống' },
    ],
  },
  BK: { // chiêu bảy sai thành chiêu của riêng hai người: sau này phải múa một mình
    ten: 'Bài kiếm hai người', ai: 'td', sau: 'CD', nghi: 2 / 12,
    buoc: [
      { noi: ['td', 'Bài này phải hai người múa mới trọn. Ta chưa dạy ai bao giờ.', 'td_bk'], zh: '这套剑法，要两个人才能舞完。我从没教过别人。', cach: '年轻女子，声音清冷，认真，略带羞涩' },
      { tranh: 'bk_a', ke: 'Tới chiêu thứ bảy, bạn xoay nhầm hướng. Hai mũi kiếm khẽ chạm nhau.', ghi: 1, hoi: [
        { ma: 0, chu: 'Hay là chiêu này đẹp hơn?', than: 1, roi: [{ noi: ['td', '…Mặt dày. Nhưng đẹp hơn thật.'] }] },
        { ma: 1, chu: 'Ta sai rồi. Làm lại nhé.', roi: [{ noi: ['td', 'Không cần. Từ nay chiêu bảy là như thế.'] }] },
      ] },
      { ta: 'Vậy bài này còn đúng nữa không?' },
      { noi: ['td', 'Sai cũng được. Chỉ hai ta biết thôi.'] },
    ],
  },
  TH: { // ở tông của bà
    ten: 'Trốn họp', ai: 'kt', sau: 'BK', nghi: 1 / 12, qua: 'tu_vi',
    buoc: [
      { noi: ['kt', 'Suỵt. Cúi đầu xuống. Họ đang tìm ta.', 'kt_th'], zh: '嘘。低头。他们正在找我。' },
      { tranh: 'th_a', ke: 'Trên mái điện, bà ngồi bó gối. Bên dưới, mấy vị trưởng lão chạy tới chạy lui.', nut: 'Ngồi xuống cạnh bà' },
      { ta: 'Người là đại trưởng lão mà lại trốn họp?' },
      { noi: ['kt', 'Họp ba canh giờ, chỉ để bàn xem ai ngồi ghế nào.'] },
      { hoi: [
        { ma: 0, chu: '(Chia cho bà nửa cái bánh)', than: 1, roi: [{ noi: ['kt', 'Tòng phạm mà còn mang theo lương thực. Được lắm.'] }] },
        { ma: 1, chu: 'Hay là người về họp đi.', roi: [{ noi: ['kt', 'Ngươi đứng về phe nào thế?'] }] },
      ] },
      { noi: ['kt', 'Nghe họ ba canh giờ, không bằng nghe ta một câu. Vận khí đi.'] },
      { ta: '({duoc})', tham: 1 },
      { noi: ['kt', 'Hai mươi năm rồi ta mới lại trốn việc. Vui thật.'] },
    ],
  },
  NT: { // mùa xuân chỉ còn một người tuyết: để dành
    ten: 'Người tuyết', ai: 'td', sau: 'TH', nghi: 2 / 12,
    buoc: [
      { tranh: 'nt_a', ke: 'Tuyết đầu mùa. Cô đắp hai người tuyết, đứng cách nhau đúng hai bước.', nut: 'Lại gần' },
      { noi: ['td', 'Tay ta lạnh, đắp mãi không tan. Cũng có lúc dùng được.', 'td_nt'], zh: '我的手冷，怎么堆都不会化。也算有点用处。', cach: '年轻女子，声音清冷，轻松，带一点自嘲' },
      { hoi: [
        { ma: 0, chu: 'Sao chúng đứng xa thế?', than: 1, roi: [{ noi: ['td', '…Gần quá thì một người sẽ bị lạnh.'] }] },
        { ma: 1, chu: 'Người bên trái giống ta.', roi: [{ noi: ['td', 'Đừng tự nhận. Nó đẹp hơn ngươi.'] }] },
      ] },
      { tranh: 'nt_b', ke: 'Sáng hôm sau, hai người tuyết đã đứng sát vào nhau.', nut: 'Nhìn sang cô' },
      { ta: 'Tỷ dời à?' },
      { noi: ['td', 'Gió đấy.'] },
    ],
  },
  DK: { // áo rách là áo người chơi; bà từng khâu áo cho trẻ con trong tòa thành cũ: để dành cho Cuốn sổ tên
    ten: 'Đường kim lệch', ai: 'kt', sau: 'NT', nghi: 1 / 12,
    buoc: [
      { tranh: 'dk_a', ke: 'Tay áo bạn rách một đường dài. Bà lấy kim chỉ ra, bắt bạn ngồi xuống bên cửa sổ.', nut: 'Ngồi xuống' },
      { noi: ['kt', 'Ngồi yên. Động đậy là ta khâu luôn vào da đấy.', 'kt_dk'], zh: '坐好。乱动的话，连你的皮一起缝上。' },
      { ta: 'Người biết may vá sao?' },
      { noi: ['kt', 'Trước kia từng khâu áo cho trẻ con. Lâu rồi.'] },
      { tranh: 'dk_b', ke: 'Đường kim xiêu vẹo, chỗ dày chỗ thưa.', nut: 'Nhìn kỹ' },
      { noi: ['kt', 'Cấm chê.'] },
      { hoi: [
        { ma: 0, chu: 'Ta sẽ mặc mãi.', than: 1, roi: [{ noi: ['kt', '…Rách nữa thì mang tới đây.'] }] },
        { ma: 1, chu: 'Hơi lệch thật.', roi: [{ noi: ['kt', 'Trả áo đây.'] }] },
      ] },
    ],
  },
  MN: { // thay cảnh Bát mì (Julytus chốt 26/12/2026): người chơi biết ngọc do Mộ trưởng lão đưa và đang yếu đi, nên sau DU mới tìm tới hỏi ông
    ten: 'Miếng ngọc nguội dần', ai: 'td', sau: 'DK', nghi: 1 / 12,
    buoc: [
      { ta: 'Mỗi lần phát bệnh, tỷ phải làm sao?' },
      { noi: ['td', 'Có miếng ngọc này. Sư phụ cho ta từ nhỏ, đeo vào là đỡ.', 'td_mn'], zh: '有这块玉。师父在我小时候给我的，戴上就会好些。', cach: '年轻女子，声音清冷，平静，带一点温柔' },
      { tranh: 'mn_a', ke: 'Cô nâng miếng ngọc trên cổ lên. Ánh sáng yếu hơn lần trước bạn thấy.', nut: 'Nhìn kỹ' },
      { ta: '(Là sư phụ đưa cho tỷ ấy…)', tham: 1 },
      { noi: ['td', 'Dạo này nó yếu đi rồi. Trước kia ấm cả đêm, giờ tới canh ba đã nguội.'] },
      { hoi: [
        { ma: 0, chu: 'Sao tỷ không nói sớm?', than: 1, roi: [{ noi: ['td', 'Nói ra thì ngươi lại lo. …Như bây giờ đấy.'] }] },
        { ma: 1, chu: 'Sư phụ biết chưa?', roi: [{ noi: ['td', 'Chưa. Người già rồi, đừng để người lo.'] }] },
      ] },
      { ta: 'Nếu nó nguội hẳn thì sao?' },
      { noi: ['td', '…Thì ngươi đứng xa ta ra một chút.'] },
    ],
  },
  NC: { // ván cờ của KT6
    ten: 'Nước cờ cuối', ai: 'kt', sau: 'MN', nghi: 1 / 12, qua: 'dot_pha',
    buoc: [
      { tranh: 'nc_a', ke: 'Ván cờ bỏ dở năm ngoái, từng quân vẫn ở chỗ cũ.', nut: 'Nhìn bàn cờ' },
      { ta: 'Người mang cả bàn cờ về đây à?' },
      { noi: ['kt', 'Tiện tay thôi.', 'kt_nc'], zh: '顺手罢了。' },
      { ta: 'Còn một nước là người thắng mà.' },
      { noi: ['kt', 'Đánh xong rồi, ngươi còn cớ gì mà tới?'] },
      { hoi: [
        { ma: 0, chu: 'Ta tới thì cần gì cớ.', than: 1, roi: [{ noi: ['kt', '…Vậy ngày mai cũng tới đi.'] }] },
        { ma: 1, chu: 'Vậy để ta nhận thua.', roi: [{ noi: ['kt', 'Không cho. Ngồi đó nghĩ tiếp.'] }] },
      ] },
      { noi: ['kt', 'Cầm lấy. Sắp thua cờ thì phải có gì an ủi chứ.'] },
      { ta: '({qua}… Thứ này đâu phải tiện tay mà có.)', tham: 1 },
    ],
  },
  HN: { // nối câu bỏ lửng cuối HD; bà nói đèn chỉ thả cho người đã khuất: hé về những cái tên
    ten: 'Hội đèn năm sau', ai: 'kt', sau: 'NC', nghi: 1 / 12, noi_o: 'thanh',
    buoc: [
      { noi: ['kt', 'Năm ngoái ta nói dở một câu. Ngươi còn nhớ không?', 'kt_hn'], zh: '去年，我有句话没说完。你还记得吗？' },
      { ta: 'Năm sau, nếu ta rảnh. Ta rảnh.' },
      { tranh: 'hn_a', ke: 'Bờ sông {thanh} đầy đèn. Bà lại viết từng cái tên.', nut: 'Ngồi xuống cạnh bà' },
      { ta: 'Chiếc này để ta viết.' },
      { tranh: 'hn_b', ke: 'Giữa những chiếc đèn trôi, có một chiếc mang tên bà.', nut: 'Nhìn bà' },
      { noi: ['kt', 'Đèn này chỉ thả cho người đã khuất. Ngươi không biết à?'] },
      { hoi: [
        { ma: 0, chu: 'Vậy chiếc này để cầu cho người sống lâu.', than: 1, roi: [{ noi: ['kt', '…Lần đầu có người cầu cho ta điều đó.'] }] },
        { ma: 1, chu: 'Để ta vớt lên.', roi: [{ noi: ['kt', 'Thôi, để nó trôi. Chữ ngươi xấu, chẳng ai đọc ra đâu.'] }] },
      ] },
    ],
  },
  DT: { // tông của truyện bị diệt, mọi người dời đi (ma/doi_tong.js): lần gặp lại đầu tiên, lời Julytus chốt 30/12/2026. Không có sau: keTiep tự gọi khi còn cờ doi, xem xong thì gỡ cờ. an_dong: đang những ngày cô đóng cửa thì chỉ nghe tiếng
    ten: 'Nơi ở mới', ai: 'td', an_dong: 1,
    buoc: [
      { tranh: 'td4', ke: 'Tông cũ đã thành tro. Bạn tìm mấy ngày mới thấy họ ở đây.', nut: 'Lại gần' },
      { noi: ['td', 'Còn sống là được. Chỗ ở thì đâu cũng vậy.', 'td_dt'], zh: '活着就好。住在哪里，都一样。' },
    ],
  },
  BU: { // đưa bù quà cho kiếp đã qua các cảnh có quà từ trước 0.4.1 (Julytus chốt 27/12/2026). Không có sau: keTiep tự gọi khi còn thiếu (thieuQua)
    ten: 'Túi quà quên đưa', ai: 'kt',
    buoc: [
      { noi: ['kt', 'Lần nào cũng quên. Cầm hết đi.'] },
      { hoi: [{ ma: 0, chu: '(Nhận lấy)', roi: [{ ta: '({bu})', tham: 1 }] }] },
    ],
  },
  DU: { // cảnh kỉ niệm cuối: miếng ngọc yếu đi, dẫn vào Lời khẩn cầu. Vẫn cách nhau hai bước
    ten: 'Điều ước', ai: 'td', sau: 'HN', nghi: 1 / 12,
    buoc: [
      { noi: ['td', 'Đêm nay có sao băng. Ngươi muốn xem không?', 'td_du'], zh: '今晚有流星。你想看吗？', cach: '年轻女子，声音清冷，轻柔，略带期待' },
      { tranh: 'du_a', ke: 'Trên sườn núi, hai người ngồi cách nhau hai bước. Sao rơi đầy trời.', nut: 'Ngẩng lên nhìn' },
      { ta: 'Tỷ ước gì thế?' },
      { noi: ['td', 'Nói ra thì mất linh.'] },
      { hoi: [
        { ma: 0, chu: 'Ta ước năm sau lại được ngồi đây.', than: 1, roi: [{ noi: ['td', '…Ngươi vừa nói ra rồi đấy.'] }] },
        { ma: 1, chu: 'Ta không tin mấy thứ này.', roi: [{ noi: ['td', 'Vậy để ta ước luôn phần ngươi.'] }] },
      ] },
      { tranh: 'du_b', ke: 'Miếng ngọc trên cổ cô tối đi một nhịp, rồi mới sáng lại.', nut: 'Nhìn cô' },
      { ta: 'Tỷ lạnh à?' },
      { noi: ['td', 'Không. Ngồi thêm một lát nữa thôi.'] },
    ],
  },
};
