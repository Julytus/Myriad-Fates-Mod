// Bí mật của miếng ngọc: sau các kỉ niệm (ki_niem.js), từ Lời khẩn cầu trở đi. Cách viết một bước: đầu index.js.
export default {
  LK: { // Julytus chốt lời 26/12/2026: người chơi tự đi hỏi, cảnh không có nút chọn. Ông chỉ nhận đã trộm ngọc; chuyện cả tòa thành chết để dành cho Cuốn sổ tên. "Đêm ấy ta nhặt được Tuyết Dao" là manh mối cho cảnh đó
    ten: 'Lời khẩn cầu', ai: 'mo', sau: 'DU', nghi: 1 / 12,
    buoc: [
      { tranh: 'mo1', ke: 'Đêm khuya, bạn tự tìm tới phòng Mộ trưởng lão. Ông đang ngồi trước hai bài vị.', nut: 'Bước vào' },
      { noi: ['mo', 'Khuya thế này, ngươi tìm ta có việc gì?', 'mo_lk'], zh: '这么晚了，你来找我，有什么事？', cach: '年长男性，低沉苍老，平静，语速缓慢' },
      { ta: 'Miếng ngọc trên cổ sư tỷ, là của Khuynh Thành phải không?' },
      { noi: ['mo', '…Ai nói với ngươi?'] },
      { ta: 'Không ai cả. Bà ấy vẫn đang tìm nó.' },
      { noi: ['mo', 'Phải. Hai mươi năm trước, người trộm nó là ta.'] },
      { noi: ['mo', 'Ta trộm về cứu con gái. Về tới nơi thì nó đã đi rồi.'] },
      { noi: ['mo', 'Đêm ấy ta nhặt được Tuyết Dao, người nó cũng lạnh y như vậy.'] },
      { ta: 'Miếng ngọc đang yếu đi.' },
      { noi: ['mo', 'Ta biết. Ta tìm cách khác suốt hai mươi năm, vẫn chưa được.'] },
      { noi: ['mo', 'Xin ngươi giữ kín cho ta. Con bé mà biết, nó sẽ tháo ngọc ra.'] },
      { ta: '(Mình có nên nói với tỷ ấy không?)', tham: 1 },
    ],
  },
  AT: { // Julytus chốt lời 26/12/2026. Nút 0 nói thật, nút 1 giấu cô, về sau phải trả giá. Cả hai ngả cô vẫn đeo ngọc
    ten: 'Ấm trà đóng băng', ai: 'td', sau: 'LK', nghi: 1 / 12,
    buoc: [
      { tranh: 'at_a', ke: 'Cô tự tay pha một ấm trà. Trà đóng băng ngay trong ấm.', nut: 'Ngồi xuống' },
      { noi: ['td', 'Trà của bà ấy, ngươi uống ngay. Trà của ta thì phải đợi tan. Ngươi có đợi không?', 'td_at'], zh: '她的茶，你一来就喝。我的茶，得等它化开。你愿意等吗？', cach: '年轻女子，声音清冷，故作平淡，带一点醋意' },
      { phu: 1, nho: 'doi_tra', hoi: [
        { ma: 0, chu: 'Ta đợi.', than: 1, roi: [{ noi: ['td', '…Lâu đấy.'] }] },
        { ma: 1, chu: 'Hay để ta nhóm lửa?', roi: [{ noi: ['td', 'Nhóm lửa thì còn gì là trà của ta.'] }] },
      ] },
      { tranh: 'at_b', ke: 'Tới canh hai, băng mới tan. Cô rót cho bạn chén đầu tiên.', nut: 'Uống một ngụm' },
      { ta: '(Nhạt, hơi đắng.)', tham: 1 },
      { ta: 'Ngon.' },
      { noi: ['td', 'Nói dối.'] },
      { noi: ['td', 'Dạo này sư phụ cứ nhìn ta rồi thở dài. Ngươi biết vì sao, đúng không?'] },
      { hoi: [
        { ma: 0, chu: 'Miếng ngọc của tỷ là của Khuynh Thành. Sư phụ đã trộm nó để cứu người.', than: 1, roi: [
          { noi: ['td', '…Ngươi biết từ bao giờ?'] },
          { ta: 'Từ tháng trước.' },
          { tranh: 'at_c', ke: 'Cô nắm chặt miếng ngọc trong tay, rất lâu không nói gì.', nut: 'Đợi cô' },
          { noi: ['td', 'Đừng nói với sư phụ là ta đã biết.'] },
        ] },
        { ma: 1, chu: 'Không có gì đâu.', lua: 'td', roi: [{ noi: ['td', '…Ừm.'] }] },
      ] },
    ],
  },
};
