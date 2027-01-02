// Cốt truyện: gộp các chương. Thêm chương: tạo chuong_<n>.js rồi thêm vào TRUYEN bên dưới, đúng thứ tự (sự kiện đứng trước được xét trước).
// Mỗi sự kiện là một chuỗi bước, ma/chay_truyen.js chạy lần lượt:
//   noi: [người, câu, tệp tiếng] · ta: câu người chơi nói
//   tranh: thẻ tranh, tên tệp trong tranh/ (webp 1120x700) · ke: lời kể 1-2 câu ngắn · nut: chữ trên nút
//   sau: sự kiện phải xong trước; có sau thì mở khi người chơi tới tận nơi bấm Trò chuyện, không có thì tự mở khi vào tông
//   nghi: số năm trong game phải trôi qua kể từ khi xong sự kiện đứng trước (1 / 12 là một tháng); không ghi là nối ngay, chỉ dành cho cảnh mà người chơi phải tự đi tới nơi khác (LL2, 2.2) LL3 cùng đêm với LL2, và KT1 ngay sau 3.2 (ghi lien: 1): các cảnh còn lại phải có giãn cách (Julytus chốt 25/12/2026). Từ 1.1 tới TD4 cộng lại 10 tháng, chưa kể đường đi: phải dưới một năm, vì giỗ mỗi năm một lần, dài hơn thì đã có một lần giỗ trôi qua mà không ai nhắc
//   canh_gioi: đặt ở sự kiện, người chơi phải tới cảnh giới này mới mở (2 là Trúc Cơ), thêm tieu thì phải tới cả tiểu cảnh giới ấy (0 Sơ kỳ, 1 Trung kỳ, 2 Hậu kỳ, 3 Đại viên mãn) · duoi, tu: bước chỉ hiện khi người chơi còn dưới, hoặc đã từ cảnh giới này trở lên · da_hen: bước chỉ hiện khi ở 1.1 cô đã hẹn chờ Trúc Cơ
//   du_than: đặt ở sự kiện, cần chừng ấy điểm thân với người ấy (cộng than của các nút đã chọn) mới có; chưa đủ thì bỏ qua luôn, cảnh sau nối vào cảnh trước nó và vẫn chờ đủ ngày của cả hai
//   {han} trong câu: hắn hoặc muội ấy, theo giới tính người chơi · cach: lời dặn cách đọc cho giong_web.py
//   noi thiếu tệp tiếng: câu chưa có giọng, chỉ hiện chữ; thieu là tên tệp sẽ làm (giong_mau/giong_web.py), có tệp rồi thì chuyển tên vào noi · than: điểm thân của nút, tính lại được từ nút đã ghi trong xong
//   tham: 1 là lời nghĩ thầm: câu đặt trong ngoặc, chữ nghiêng, KHÔNG có giọng (người dùng chốt 24/12/2026)
//   di: người ấy lặng lẽ bỏ đi, không nói gì; đặt ở bước cuối
//   noi_o: 'll': cảnh mở ở nơi lịch luyện (vùng hoang gần tông nhất, mod tự chọn) chứ không ở chỗ người ấy; {noi} trong câu là tên nơi đó. 'thanh': tòa thành gần tông nhất, tên là {thanh}. Sự kiện không có hoi thì ghi xong khi đọc hết
//   hoi: [{ chu, roi }] nút chọn; chữ đặt trong ngoặc tròn là hành động, không phải lời nói
//   tranh kèm hoi: thẻ có nhiều nút thay cho nut, không ghi vào xong. lai: 1 là nói xong thì về lại thẻ, nút ấy biến mất. ghi: 1 ở thẻ: đây là lượt chọn chính, có ghi vào xong
//   người nói 'dm': đồng môn, người trẻ nhất đang ở tông của người chơi (mod tự chọn), KHÔNG có giọng: chỉ nhân vật chính có giọng (người dùng chốt 25/12/2026)
//   người nói 'qs': quản sự, người lớn tuổi nhất tông ngoài cốt truyện; 'hau': người hầu, 'tre': đứa trẻ, 'ol': ông lão, chỉ nghe tiếng, không hiện hình; cũng không có giọng
//   ma: mã của nút, là số được ghi vào kiếp của người chơi. ĐÃ PHÁT HÀNH THÌ KHÔNG ĐỔI, KHÔNG DÙNG LẠI, KHÔNG BỎ; đổi chữ hay đổi thứ tự nút thì được, nút mới lấy số chưa dùng (kich_ban/kiem_ma.mjs so với kich_ban/nut_da_phat.json)
//   phu: 1 ở bước có hoi: lượt chọn phụ, không ghi vào xong (xong chỉ giữ nút của lượt chọn chính). nho: tên của lượt chọn phụ, ghi vào phu của kiếp; thẻ có nhiều nút mà không có ghi cũng phải có nho
//   Chèn cảnh vào giữa mạch: người đã qua một cảnh đứng sau nó thì tự bỏ qua (ma/tien_trinh.js, daQua)
//   {tong_kt} trong câu: tên tông của Khuynh Thành (game chọn, mỗi kiếp một khác)
//   {cong_phap} trong câu: tên công pháp Khuynh Thành tặng (ma/tang.js)
//   qua: đặt ở sự kiện, Khuynh Thành cho gì khi ghi nút: 'tu_vi', 'dan' (đan tăng tu vi), 'dot_pha' (đan đột phá cảnh giới kế), 'linh_thach' ({linh_thach} là số viên); ghi vào qua của kiếp, mỗi cảnh một lần. {qua}, {duoc}, {bu}: lời theo món thật đã nhận (ma/hop.js)
//   neu: [sự kiện, nút]: bước chỉ hiện khi ở sự kiện ấy đã chọn đúng nút đó; đặt ở cả sự kiện thì không thỏa là bỏ qua, sự kiện sau nối thẳng vào cái đứng trước nó
//   hai_doi: 1 hoặc 0: bước (hoặc cả sự kiện, chỉ nhận 1) chỉ có khi đã, hoặc chưa, nói dối Tuyết Dao hai lần: giấu cô ở Ấm trà đóng băng rồi lại bảo không biết ở Ba viên sỏi · khong_hoi: ở sự kiện có ngả không gặp lượt chọn chính: mã ghi vào xong cho ngả ấy
//   lua: 'kt' hoặc 'td' ở nút: chọn nút này là đã lừa người ấy; các chương sau tính lại từ xong, không ghi cờ riêng
//   an: 1: chỉ nghe tiếng người ấy, không thấy người; đặt ở cả sự kiện, hoặc ở từng bước (cả bước ta và hoi)
//   an_dong: 1 ở sự kiện: như an, nhưng chỉ trong những ngày Tuyết Dao đóng cửa (từ 2.2 tới DC2)
//   vang: 1: người ấy không đứng trong khung và không nói gì · dong: chữ thay cho "... có chuyện" ở cột Trước mắt · lap: 1: cảnh nhỏ xem lại được, không ghi vào xong
//   ngau: cảnh ghé thăm bất ngờ (tham_hoi.js), ghi vào ngau của kiếp chứ không vào xong; bi_thuong, da_cho, {ke_thu}, {doi_lai} chỉ dùng ở đó
// Không viết lời kể trong khung đối thoại (người dùng chốt 24/12/2026): hai người đứng yên khi nói; việc gì cần thấy thì vẽ vào thẻ tranh. Lời kể chỉ nằm trong thẻ tranh, theo cách dẫn truyện của DLC Ngũ Đóa Kim Hoa.
// zh là câu tiếng Trung của tệp tiếng (giong_mau/giong_web.py đọc từ đây).
import chuong1 from './chuong_1.js';
import chuong2 from './chuong_2.js';
import chuong3 from './chuong_3.js';
import chuong4 from './chuong_4.js';
import chuong5 from './chuong_5.js';
import kiNiem from './ki_niem.js';
import biMat from './bi_mat.js';
import kiNiem2 from './ki_niem_2.js';
import baVienSoi from './ba_vien_soi.js';
import thamHoi from './tham_hoi.js';
import thamTuyetDao from './tham_tuyet_dao.js';

export const TRUYEN = { ...chuong1, ...chuong2, ...chuong3, ...chuong4, ...chuong5, ...kiNiem, ...biMat, ...kiNiem2, ...baVienSoi, ...thamTuyetDao, ...thamHoi };
export { DUOI, DUOI_CANH_GIOI } from './tham_tuyet_dao.js';
