// Ghé thăm bất ngờ (Julytus chốt 27/12/2026): bị thương thì được hỏi thăm (hoi), bị người có tên đánh trọng thương hoặc cướp thì được trả thù (thu, rồi ve), gặp người kia nhiều quá thì ghen (ghen). Lúc nào ai tới: ma/ngau.js. Cách viết một bước: đầu index.js.
// Tên cảnh: <loại>_<người><bản>. thu_x<i> để đi (nút 1) thì một tháng sau tới ve_x<i>. Không ghi vào xong, không tính điểm thân. Tình duyên còn khóa: ghen chỉ dừng ở hờn dỗi.
// Người chơi bị thương nhưng vẫn tỉnh, vẫn đi lại (Julytus dặn 27/12/2026): đừng viết mê man, ngất, tỉnh dậy. Tranh và lời theo kiểu tinh nghịch, giận nhẹ.
// Đan vào túi lúc ghi nút, nên câu có {qua} phải đứng sau nút, và đừng viết là đã uống viên ấy. {ke_thu}: tên kẻ thù · {doi_lai}: số linh thạch đòi về · bi_thuong: 1: bước chỉ hiện khi người chơi đang mang thương · da_cho: 'td': bước chỉ hiện khi người ấy vừa cho đan.
// Kẻ thù là NPC thật và game không đổi gì ở người ấy: đừng kể là chết hay tàn phế, đừng gọi theo giới tính.
const C = {
  hoi_td0: [
    { noi: ['td', 'Đừng cử động. Ta để đan ở đây, ngươi tự lấy.', 'td_hoi0'], zh: '别动。丹药放在这里，你自己拿。', cach: '年轻女子，声音清冷，克制，藏着担心' },
    { tranh: 'gt_td_hoi', ke: 'Cô quay mặt đi, dùng vỏ kiếm đẩy lọ đan về phía bạn.', nut: 'Nhìn lọ đan' },
    { ta: 'Tỷ ngồi xa thế làm gì?' },
    { noi: ['td', 'Ta lạnh lắm. Lại gần thì vết thương lâu lành.'] },
    { hoi: [
      { ma: 0, chu: '(Với tay lấy lọ đan)', roi: [{ noi: ['td', 'Lần sau đánh không lại thì chạy. …Không ai cười ngươi đâu.'] }] },
      { ma: 1, chu: 'Ta không sao, xước nhẹ thôi.', roi: [{ noi: ['td', 'Máu thấm ra áo rồi kìa. Cầm lấy.'] }] },
    ] },
    { ta: '({qua}… Tỷ ấy đi tìm từ bao giờ?)', tham: 1 },
  ],
  hoi_td1: [
    { tranh: 'gt_td_hoi2', ke: 'Khuya rồi mà cô còn ngồi quạt bếp thuốc cho bạn. Cả dãy bát bên cạnh đều đã đóng băng.', nut: 'Lại gần' },
    { noi: ['td', 'Bị thương mà còn đi lung tung. …Đỡ đau chưa?', 'td_hoi1'], zh: '受了伤，还到处乱跑。……还疼不疼？', cach: '年轻女子，声音清冷，轻轻的埋怨，带一点赌气，关心' },
    { ta: 'Tỷ ngồi đây từ tối à?' },
    { noi: ['td', 'Tiện đường ghé qua thôi.'] },
    { ta: '(Nửa đêm mà tiện đường…)', tham: 1 },
    { hoi: [
      { ma: 0, chu: 'Tỷ về nghỉ đi, ta đỡ rồi.', roi: [{ noi: ['td', 'Ngươi uống hết thuốc thì ta về.'] }] },
      { ma: 1, chu: 'Thuốc đóng băng hết rồi kìa.', roi: [{ noi: ['td', '…Ta cầm bát nào, bát ấy đông. Ngươi chịu khó vậy.'] }] },
    ] },
    { noi: ['td', 'Còn viên đan này, giữ lấy.'] },
    { ta: '({qua}. Vỏ lọ còn đọng sương.)', tham: 1 },
  ],
  hoi_td2: [
    { noi: ['td', 'Đưa tay đây. …Thôi, để xuống. Ta nhìn là được.', 'td_hoi2'], zh: '把手给我。……算了，放下吧。我看看就好。', cach: '年轻女子，声音清冷，先急切，后犹豫，退缩' },
    { ta: 'Tỷ sợ ta đau à?' },
    { noi: ['td', 'Ta sợ chính ta làm ngươi đau.'] },
    { hoi: [
      { ma: 0, chu: 'Vậy tỷ nhìn cho kỹ nhé.', roi: [{ noi: ['td', 'Nhìn rồi. Lần nào ngươi cũng bất cẩn như thế.'] }] },
      { ma: 1, chu: '(Giấu tay ra sau lưng)', roi: [{ noi: ['td', 'Giấu cũng vô ích. Ta thấy từ xa rồi.'] }] },
    ] },
    { noi: ['td', 'Đan ta để trên bàn. Nhớ uống trước khi ngủ.'] },
    { ta: '({qua}. Dưới lọ còn có mảnh giấy ghi cách uống.)', tham: 1 },
  ],
  hoi_kt1: [
    { noi: ['kt', 'Ai cho phép ngươi ra nông nỗi này?', 'kt_hoi1'], zh: '谁准你，把自己弄成这样的？', cach: '成熟女子，声音偏低，压着怒气，心疼' },
    { ta: 'Ta cũng đâu có muốn.' },
    { noi: ['kt', 'Ngồi xuống. Ta chưa mắng xong.'] },
    { hoi: [
      { ma: 0, chu: '(Ngoan ngoãn ngồi xuống)', roi: [{ noi: ['kt', '…Ngoan thế này thì ta mắng sao được nữa.'] }] },
      { ma: 1, chu: 'Người lo cho ta à?', roi: [{ noi: ['kt', 'Ta lo mất người bưng trà.'] }] },
    ] },
    { tranh: 'gt_kt_hoi', ke: 'Bà băng tay cho bạn, rồi thắt một chiếc nơ to hơn cả bàn tay. Trong nơ giấu một viên đan.', nut: 'Giơ tay lên nhìn' },
    { ta: '({qua}. Miệng thì mắng, tay thì thắt nơ.)', tham: 1 },
  ],
  hoi_kt2: [
    { noi: ['kt', 'Há miệng ra. Đừng hỏi là thuốc gì.', 'kt_hoi2'], zh: '张嘴。别问，是什么药。', cach: '成熟女子，从容，不容拒绝，带一点笑意' },
    { ta: 'Khoan, ít ra người cũng phải…' },
    { noi: ['kt', 'Đắng không?'] },
    { hoi: [
      { ma: 0, chu: 'Đắng lắm.', roi: [{ noi: ['kt', 'Đắng thì lần sau mới nhớ mà tránh.'] }] },
      { ma: 1, chu: 'Ngọt.', roi: [{ noi: ['kt', 'Nói dối. Đắng tới mức ta còn phải nhăn mặt.'] }] },
    ] },
    { noi: ['kt', 'Còn một viên nữa, mang theo người. Đau thì uống.'] },
    { ta: '({qua}. Bà ấy đã nếm thử thuốc trước cho mình sao?)', tham: 1 },
  ],
  thu_td0: [
    { noi: ['td', 'Ai làm?', 'td_thu0'], zh: '谁干的？', cach: '年轻女子，声音极冷，压着怒意' },
    { ta: 'Kẻ đó tên {ke_thu}. Ta không sao đâu.' },
    { tranh: 'gt_td_thu', ke: 'Cô ôm chặt thanh kiếm, phồng má. Quanh chân cô, sương đóng thành một vòng tròn.', nut: 'Nhìn cô' },
    { noi: ['td', 'Ta không hỏi ngươi có sao không.'] },
    { hoi: [
      { ma: 0, chu: '(Đứng chắn trước mặt cô)', roi: [{ noi: ['td', 'Tránh ra. …Thôi được. Ta không đi, ngươi cũng đừng đi tìm kẻ đó.'] }] },
      { ma: 1, chu: 'Tỷ cẩn thận nhé.', roi: [{ noi: ['td', 'Ngươi ở yên đây. Ta đi rồi về.'] }] },
    ] },
    { ta: '(Tỷ ấy để lại một viên {qua}.)', tham: 1, bi_thuong: 1 },
  ],
  thu_td1: [
    { noi: ['td', 'Ta nghe chuyện rồi. Kẻ đó đi hướng nào?', 'td_thu1'], zh: '事情，我听说了。那人，往哪边去了？', cach: '年轻女子，声音清冷，平静得可怕' },
    { ta: '{ke_thu} mạnh lắm. Tỷ đừng đi.' },
    { noi: ['td', 'Mạnh thì ta càng phải đi. Không thì lần sau ngươi lại gặp.'] },
    { hoi: [
      { ma: 0, chu: 'Có tỷ ở đây là đủ rồi.', roi: [{ noi: ['td', '…Ngươi nói vậy thì ta đi sao được nữa.'] }] },
      { ma: 1, chu: 'Vậy tỷ nhớ về sớm.', roi: [{ noi: ['td', 'Ừm. Để đèn cho ta.'] }] },
    ] },
    { ta: '(Trên bàn có một viên {qua}. Tỷ ấy đặt từ lúc nào?)', tham: 1, bi_thuong: 1 },
  ],
  thu_kt0: [
    { noi: ['kt', 'Tên gì? Nói ta nghe.', 'kt_thu0'], zh: '叫什么名字？说给我听听。', cach: '成熟女子，声音偏低，慢条斯理，笑里藏刀' },
    { ta: '{ke_thu}. Người định làm gì?' },
    { tranh: 'gt_kt_thu', ke: 'Bà chống cằm cười, úp ngược chén trà. Không giọt nào rơi ra. Trà đóng băng rồi.', nut: 'Nhìn bà' },
    { noi: ['kt', '{ke_thu} à? Ta nhớ rồi.'] },
    { hoi: [
      { ma: 0, chu: 'Người đừng gây chuyện vì ta.', roi: [{ noi: ['kt', 'Ngươi hiền quá nên mới bị bắt nạt. …Thôi, lần này nghe ngươi.'] }] },
      { ma: 1, chu: 'Người nhẹ tay thôi nhé.', roi: [{ noi: ['kt', 'Ta lúc nào chẳng nhẹ tay.'] }] },
    ] },
    { ta: '(Bà ấy dúi vào tay mình một viên {qua}.)', tham: 1, bi_thuong: 1 },
  ],
  thu_kt1: [
    { noi: ['kt', 'Động vào người của ta mà còn dám đi đường lớn.', 'kt_thu1'], zh: '动了我的人，还敢走大路。', cach: '成熟女子，声音偏低，冷笑，护短' },
    { ta: 'Ta thành người của người từ bao giờ thế?' },
    { noi: ['kt', 'Từ lúc ngươi bưng trà cho ta.'] },
    { hoi: [
      { ma: 0, chu: 'Bỏ qua đi, ta không để bụng.', roi: [{ noi: ['kt', 'Ngươi không để bụng, ta thì có. …Nhưng thôi, nể ngươi.'] }] },
      { ma: 1, chu: 'Vậy người đi sớm về sớm.', roi: [{ noi: ['kt', '{ke_thu}, đúng không? Ngươi lo pha sẵn trà đi.'] }] },
    ] },
    { ta: '(Bà ấy đi rồi mới thấy trong tay áo mình có một viên {qua}.)', tham: 1, bi_thuong: 1 },
  ],
  ve_td0: [
    { tranh: 'gt_td_ve', ke: 'Cô quay mặt đi, chìa ra một túi tiền. Sau lưng cô là hàng dấu chân phủ sương.', nut: 'Đón lấy' },
    { noi: ['td', 'Xong rồi. Thứ kẻ đó nợ ngươi, ta đòi về đây.', 'td_ve0'], zh: '办完了。那人欠你的，我要回来了。', cach: '年轻女子，声音清冷，平淡，有些疲惫' },
    { ta: 'Tỷ có bị thương không?' },
    { noi: ['td', 'Không. …Rách tay áo thôi.'] },
    { hoi: [
      { ma: 0, chu: 'Để ta vá cho tỷ.', roi: [{ noi: ['td', 'Ngươi mà biết vá. …Thôi, thử đi.'] }] },
      { ma: 1, chu: 'Lần sau cho ta đi cùng.', roi: [{ noi: ['td', 'Đừng để có lần sau.'] }] },
    ] },
    { ta: '({doi_lai} linh thạch, viên nào cũng lau sạch.)', tham: 1 },
  ],
  ve_td1: [
    { noi: ['td', 'Ngươi để đèn thật à?', 'td_ve1'], zh: '你还真的，留着灯？', cach: '年轻女子，声音清冷，意外，柔软下来' },
    { ta: 'Tỷ dặn mà.' },
    { noi: ['td', 'Ta chỉ nói vậy thôi. …Nhưng từ xa nhìn thấy thì vui.'] },
    { hoi: [
      { ma: 0, chu: '{ke_thu} sao rồi?', roi: [{ noi: ['td', 'Còn sống. Ta chỉ bắt trả lại đồ, và nhận lỗi.'] }] },
      { ma: 1, chu: 'Tỷ về là tốt rồi.', roi: [{ noi: ['td', '…Ừm. Ta về rồi.'] }] },
    ] },
    { ta: '({doi_lai} linh thạch… Tỷ ấy đòi lại cả tiền cho mình.)', tham: 1 },
  ],
  ve_kt0: [
    { noi: ['kt', 'Ta nhẹ tay lắm. Kẻ đó còn tự đi về được.', 'kt_ve0'], zh: '我下手很轻。那人，还能自己走回去。', cach: '成熟女子，慵懒，得意，带着笑意' },
    { ta: 'Chỉ vậy thôi sao?' },
    { tranh: 'gt_kt_ve', ke: 'Bà gác chân lên một chiếc hòm gỗ. Đằng xa, {ke_thu} đang chạy thục mạng.', nut: 'Nhìn theo' },
    { noi: ['kt', 'Khóc hơi to. Phiền cả phố.'] },
    { hoi: [
      { ma: 0, chu: 'Người có mệt không?', roi: [{ noi: ['kt', '…Lâu lắm rồi không ai hỏi ta câu này.'] }] },
      { ma: 1, chu: 'Người dọa người ta tới mức nào thế?', roi: [{ noi: ['kt', 'Ta chỉ ngồi xuống uống trà cùng. Kẻ đó tự run.'] }] },
    ] },
    { ta: '({doi_lai} linh thạch. Chắc kẻ đó dốc sạch túi rồi.)', tham: 1 },
  ],
  ve_kt1: [
    { noi: ['kt', 'Trà đâu? Ta dặn rồi mà.', 'kt_ve1'], zh: '茶呢？我不是交代过了吗？', cach: '成熟女子，慵懒，撒娇般的埋怨' },
    { tranh: 'gt_kt_ve2', ke: 'Bà ngồi dựa ra, phe phẩy quạt, giơ chiếc chén trống về phía bạn.', nut: 'Rót trà' },
    { ta: '{ke_thu} thế nào rồi?' },
    { noi: ['kt', 'Xin lỗi ngươi ba lần. Hai lần đầu ta nghe chưa thật lòng.'] },
    { hoi: [
      { ma: 0, chu: 'Cảm ơn người.', roi: [{ noi: ['kt', 'Cảm ơn thì rót thêm chén nữa.'] }] },
      { ma: 1, chu: 'Người hơi quá tay rồi.', roi: [{ noi: ['kt', 'Ừ. Ta thích thế.'] }] },
    ] },
    { ta: '({doi_lai} linh thạch. Bà ấy đẩy sang như đẩy đĩa bánh.)', tham: 1 },
  ],
  ghen_td0: [
    { noi: ['td', 'Trên áo ngươi có mùi trà.', 'td_ghen0'], zh: '你衣服上，有茶香。', cach: '年轻女子，声音清冷，故作平淡，微微吃醋' },
    { ta: 'Ta vừa uống với Cơ trưởng lão.' },
    { tranh: 'gt_td_ghen', ke: 'Cô chống cằm nhìn đi chỗ khác, một ngón tay đẩy chén trà sang cho bạn. Trà đã đóng băng.', nut: 'Nhận chén' },
    { noi: ['td', 'Ta có hỏi đâu. …Uống đi.'] },
    { hoi: [
      { ma: 0, chu: 'Trà của tỷ ngon hơn.', roi: [{ noi: ['td', 'Trà đóng băng mà ngon. …Nịnh cũng phải có chừng.'] }] },
      { ma: 1, chu: 'Tỷ giận à?', roi: [{ noi: ['td', 'Không. Ta đang đợi trà tan.'] }] },
    ] },
    { noi: ['td', 'Lần sau… uống ở đây trước rồi hãy đi.'] },
  ],
  ghen_td1: [
    { noi: ['td', 'Dạo này ngươi bận nhỉ.', 'td_ghen1'], zh: '你最近，挺忙的。', cach: '年轻女子，声音清冷，淡淡的，带一点委屈' },
    { ta: 'Cũng không bận lắm.' },
    { noi: ['td', 'Vậy sao bỏ tập kiếm nửa tháng rồi?'] },
    { hoi: [
      { ma: 0, chu: 'Ta tập ngay bây giờ.', roi: [{ noi: ['td', 'Tập một mình thì sai hết. …Để ta tập cùng.'] }] },
      { ma: 1, chu: 'Tỷ đếm từng ngày à?', roi: [{ noi: ['td', 'Ta đếm lá rụng. Tiện thể thôi. …Rút kiếm ra.'] }] },
    ] },
    { tranh: 'gt_td_ghen2', ke: 'Cô chĩa kiếm gỗ về phía bạn, trên đầu còn dính một chiếc lá. Không biết đã đợi từ bao giờ.', nut: 'Vào thế' },
  ],
  ghen_kt0: [
    { noi: ['kt', 'Sư tỷ của ngươi khỏe chứ? Ta hỏi vậy thôi.', 'kt_ghen0'], zh: '你师姐，还好吧？我随口问问。', cach: '成熟女子，故作随意，慵懒，带一点酸意' },
    { ta: 'Tỷ ấy vẫn khỏe.' },
    { tranh: 'gt_kt_ghen', ke: 'Bà khoanh tay quay lưng lại, chốc chốc lại liếc nhìn bạn.', nut: 'Lại gần' },
    { noi: ['kt', 'Ừ. Gặp nhau suốt thì phải biết rõ chứ.'] },
    { noi: ['kt', 'Nghe nói nàng ta còn cho ngươi đan. Tốt hơn đan của ta không?'], da_cho: 'td' },
    { hoi: [
      { ma: 0, chu: 'Người ghen à?', roi: [{ noi: ['kt', 'Ta từng này tuổi rồi, ghen cái gì. …Đừng có cười.'] }] },
      { ma: 1, chu: 'Mai ta lại tới thăm người.', roi: [{ noi: ['kt', 'Ta có bảo ngươi tới đâu. …Nhớ mang bánh.'] }] },
    ] },
  ],
  ghen_kt1: [
    { noi: ['kt', 'Để ta tính xem. Bao lâu rồi ngươi mới nhớ ra ta?', 'kt_ghen1'], zh: '让我算算。你有多久，没想起我了？', cach: '成熟女子，慵懒，似笑非笑，埋怨' },
    { ta: 'Ta vẫn nhớ người mà.' },
    { tranh: 'gt_kt_ghen2', ke: 'Bà xòe ngón tay ra đếm, tay kia đẩy chén trà về phía bạn. Trà đã nguội từ lâu.', nut: 'Nhìn chén trà' },
    { noi: ['kt', 'Nhớ mà không tới thì khác gì quên.'] },
    { hoi: [
      { ma: 0, chu: '(Uống cạn chén trà nguội)', roi: [{ noi: ['kt', '…Đồ ngốc. Để ta pha ấm khác.'] }] },
      { ma: 1, chu: 'Tại ta nhiều việc quá.', roi: [{ noi: ['kt', 'Nhiều việc, hay nhiều người?'] }] },
    ] },
    { noi: ['kt', 'Thôi, tha cho ngươi. Lần sau ghé ta trước.'] },
  ],
};
const TEN = { hoi: 'Hỏi thăm', thu: 'Ai làm?', ve: 'Đòi nợ về', ghen: 'Hờn dỗi' };
export default Object.fromEntries(Object.entries(C).map(([k, buoc]) => { const [loai, x] = k.split('_'); return [k, { ten: TEN[loai], ai: x.slice(0, 2), lap: 1, ngau: loai, buoc }]; }));
