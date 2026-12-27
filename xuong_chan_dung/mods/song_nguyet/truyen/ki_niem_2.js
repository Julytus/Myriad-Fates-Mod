// Bốn kỉ niệm sau Ấm trà đóng băng, trước Cuốn sổ tên (Julytus chốt lời và tranh 27/12/2026): cot_truyen/nhap_4_ki_niem.md. Lời hợp cả với người đã nói thật lẫn người đã giấu ở Ấm trà. Cách viết một bước: đầu index.js.
// Tuyết Dao vẫn cách hai bước, chưa nắm tay: để dành cho TD9.
export default {
  CA: { // ở tông của bà. Tiền cá là quà linh thạch (ma/tang.js)
    ten: 'Câu cá', ai: 'kt', sau: 'AT', nghi: 1 / 12, qua: 'linh_thach',
    buoc: [
      { noi: ['kt', 'Thi câu cá không? Ai thua thì nướng.', 'kt_ca'], zh: '比钓鱼，敢不敢？谁输了，谁烤鱼。', cach: '成熟女子，慵懒，带着笑意，挑衅，兴致很高' },
      { tranh: 'cau_a', ke: 'Nửa canh giờ sau, giỏ của bạn có ba con cá. Giỏ của bà vẫn trống không.', nut: 'Nhìn sang bà' },
      { noi: ['kt', 'Cá ở đây khinh người.'] },
      { ta: 'Người tỏa lạnh thế kia, cá nào dám tới.' },
      { noi: ['kt', 'Ngươi vừa nói gì?'] },
      { ta: 'Ta nói cá ở đây khinh người.' },
      { tranh: 'cau_b', ke: 'Bà thò tay xuống nước. Cả khúc suối đóng băng, cá kẹt cứng bên trong.', nut: 'Đếm cá' },
      { noi: ['kt', 'Mười bảy con. Tính là ta câu được.'] },
      { hoi: [
        { ma: 0, chu: 'Vậy là ta thua. Để ta nướng.', than: 1, roi: [{ noi: ['kt', 'Nhường lộ liễu quá. …Nhưng ta thích.'] }] },
        { ma: 1, chu: 'Thế này là ăn gian.', roi: [{ noi: ['kt', 'Trưởng lão thì không gọi là ăn gian. Nhóm lửa đi.'] }] },
      ] },
      { tranh: 'cau_c', ke: 'Cá cháy đen một mặt. Bà vẫn ăn hết, không bỏ lại miếng nào.', nut: 'Đưa thêm một con' },
      { noi: ['kt', 'Dở thật. …Lần sau nướng bớt cháy một chút.'] },
      { noi: ['kt', 'Cầm lấy, tiền cá. Ta không ăn quỵt.'] },
      { ta: '({linh_thach} linh thạch… Cá ở đây đắt thật.)', tham: 1 },
    ],
  },
  DV: { // sương bò lên dây diều: lần đầu cái lạnh của cô làm người khác vui
    ten: 'Thả diều', ai: 'td', sau: 'CA', nghi: 1 / 12,
    buoc: [
      { noi: ['td', 'Dưới chân núi có gió. …Đi dạo một lát không?', 'td_dv'], zh: '山脚下，起风了。……要不要，下去走走？', cach: '年轻女子，声音清冷但轻柔，犹豫，小心地邀请' },
      { tranh: 'dieu_a', ke: 'Lũ trẻ đang thả diều. Một đứa chạy tới chìa cuộn dây cho cô, cô vội lùi lại.', nut: 'Nhìn cô' },
      { noi: ['td', 'Các em chơi đi. Tỷ đứng đây xem là được.'] },
      { ta: 'Tỷ sợ làm chúng lạnh à?' },
      { noi: ['td', '…Trẻ con dễ ốm lắm.'] },
      { hoi: [
        { ma: 0, chu: '(Cầm cuộn dây, đưa cho cô)', than: 1, roi: [
          { ta: 'Dây dài thế này, tỷ đứng đây vẫn chơi với chúng được.' },
          { noi: ['td', '…Ngươi lắm lý lẽ thật.'] },
        ] },
        { ma: 1, chu: 'Vậy ta thả, tỷ xem.', roi: [{ noi: ['td', 'Ngươi thả dở quá. …Đưa đây.'] }] },
      ] },
      { tranh: 'dieu_b', ke: 'Sương từ tay cô bò dọc sợi dây, lên tận cánh diều. Cả con diều lấp lánh trong nắng.', nut: 'Ngẩng lên nhìn' },
      { noi: ['tre', 'Diều của tỷ tỷ phát sáng kìa! Tỷ làm cho em với!'] },
      { noi: ['td', '…Chúng không sợ.'] },
      { ta: 'Đẹp thế, ai mà sợ.' },
      { noi: ['td', 'Ngươi nói con diều à?'] },
      { ta: 'Tỷ đoán xem.' },
      { noi: ['td', '…Gió lớn rồi, ta không nghe rõ.'] },
    ],
  },
  QR: { // ở tòa thành năm xưa; "nàng ta không cười" dọn đường cho Cuốn sổ tên: tới đó bà mới tự kể
    ten: 'Người kể chuyện' /* đừng đặt là Tửu lâu: trong thành game đã có nút tên ấy */, ai: 'kt', sau: 'DV', nghi: 1 / 12, noi_o: 'thanh',
    buoc: [
      { noi: ['kt', 'Ngồi đi. Hôm nay ta mời, ngươi chỉ việc ăn.', 'kt_qr'], zh: '坐吧。今天我请客，你只管吃。', cach: '成熟女子，从容，声音偏低，温和随意，藏着一点心事' },
      { tranh: 'quan_a', ke: 'Người kể chuyện đập thước xuống bàn: “Đêm ấy, yêu nữ cất tiếng cười, cả tòa thành hóa thành băng!”', nut: 'Nhìn sang bà' },
      { ta: 'Hay là mình sang quán khác.' },
      { noi: ['kt', 'Ngồi yên. Đang tới đoạn hay.'] },
      { noi: ['kt', 'Kể sai một chỗ. Đêm đó nàng ta không cười.'] },
      { ta: '(Sao bà ấy biết?)', tham: 1 },
      { hoi: [
        { ma: 0, chu: '(Gắp thức ăn vào bát bà)', than: 1, roi: [
          { ta: 'Người ăn đi, nguội bây giờ.' },
          { noi: ['kt', '…Cả quán đang mắng yêu nữ, chỉ có ngươi lo thức ăn nguội.'] },
        ] },
        { ma: 1, chu: 'Để ta bảo ông ta đổi chuyện khác.', roi: [{ noi: ['kt', 'Đừng. Còn người kể, thì còn người nhớ tới họ.'] }] },
      ] },
      { tranh: 'quan_b', ke: 'Lúc về, bà để lại một thỏi bạc trên bàn. Người kể chuyện cúi rạp cảm tạ, không hề nhận ra bà.', nut: 'Đi theo bà' },
      { ta: 'Ông ta mắng cả buổi mà người còn thưởng?' },
      { noi: ['kt', 'Khách khóc cho những người trong thành. Đáng tiền.'] },
      { noi: ['kt', 'Về thôi. Đi chậm một chút, hôm nay ta no quá.'] },
    ],
  },
  DA: { // khúc hát ru là của mẹ ruột cô: để dành cho Nhà cuối phố
    ten: 'Hợp tấu', ai: 'td', sau: 'QR', nghi: 1 / 12,
    buoc: [
      { noi: ['td', 'Ngươi biết thổi sáo không? Khúc này một mình ta đàn, nghe trống lắm.', 'td_da'], zh: '你会吹笛子吗？这支曲子，我一个人弹……总觉得，少了些什么。', cach: '年轻女子，声音清冷轻柔，有些寂寞，略带羞涩' },
      { tranh: 'dan_a', ke: 'Cô ngồi trong đình, bạn đứng ngoài hiên. Tiếng đàn đi trước, tiếng sáo theo sau.', nut: 'Thổi tiếp' },
      { noi: ['td', 'Chậm nửa nhịp rồi.'] },
      { ta: 'Ta đang đợi tỷ mà.' },
      { noi: ['td', '…Ta mới là người đang đợi ngươi.'] },
      { tranh: 'dan_b', ke: 'Sương phủ kín mặt đàn. Tới đoạn cuối, một sợi dây đứt phựt.', nut: 'Nhìn cô' },
      { noi: ['td', 'Lần nào cũng đứt ở đây. Ta chưa bao giờ đàn hết khúc này.'] },
      { hoi: [
        { ma: 0, chu: '(Thổi nốt phần của cô)', than: 1, roi: [
          { tranh: 'dan_c', ke: 'Tiếng sáo nối vào chỗ dây đứt. Cô nhắm mắt nghe, ngón tay vẫn khẽ gõ nhịp.', nut: 'Thổi tới hết' },
          { noi: ['td', '…Hóa ra đoạn cuối nghe như vậy.'] },
        ] },
        { ma: 1, chu: 'Để ta thay dây cho tỷ.', roi: [{ noi: ['td', 'Thay rồi lại đứt thôi. …Nhưng ngươi cứ thay đi.'] }] },
      ] },
      { ta: 'Khúc này tên gì?' },
      { noi: ['td', 'Ta quên rồi. Chỉ nhớ hồi nhỏ, có người hay hát cho ta ngủ.'] },
      { ta: 'Sư phụ à?' },
      { noi: ['td', 'Không. Trước nữa cơ.'] },
    ],
  },
};
