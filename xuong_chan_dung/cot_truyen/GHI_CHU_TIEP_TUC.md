# Song Nguyệt: ghi chú để làm tiếp ở máy khác (24/12/2026)

Chỗ nào để gì, cách thêm cảnh, cách thử: `../SO_DO.md`.

## Đang ở đâu
- Bản đã phát hành: **0.3.0** (25/12/2026), từ 1.1 tới CT, 23 sự kiện. Cách phát hành: `../SO_DO.md`.
- Đang làm: nửa sau chương 5 (mục cuối). Chưa bàn: cảnh ngắn của sư tỷ giữa 1.1 và Trúc Cơ.
- Kiếp mới có cốt truyện; kiếp bắt đầu từ bản 0.2.0 thì hai nhân vật cũ bị xóa, rồi gặp Tuyết Dao như kiếp mới.

## Đã chốt
- Lời kể 1–2 câu chỉ nằm trong thẻ tranh; khung đối thoại chỉ có lời nói. Hai nhân vật đứng yên. Không có vòng trang trí sau lưng.
- Câu suy nghĩ: đặt trong ngoặc, chữ nghiêng (`tham: 1`), **không có giọng**.
- Không đổi luật, không khóa Tỉ thí, không gắn cờ vào kiếp. Giọng tiếng Trung.
- Khoảng nghỉ (`nghi`): LL1 sau 1.1 một tháng, TD2 sau LL3 hai tháng, MO1 sau TD2 sáu tháng (người dùng chốt 25/12/2026), TD4 sau MO1 một tháng. Cộng lại 10 tháng: ngày giỗ phải rơi vào năm đầu, dài hơn thì một lần giỗ đã trôi qua mà không ai nhắc. Chương 2 nối ngay sau TD4 ("Ngày mai là giỗ"); chương 3 cũng nối ngay; các chương sau nữa cách nhau 1 năm; cảnh nối ngay thì không nghỉ. Cửa sổ `choi_thu/chuong1.bat` bỏ chờ; `CHO=1` thì chờ như thật.
- **Quy tắc giọng (Julytus chốt 25/12/2026):** trong mỗi cảnh, mỗi nhân vật chỉ lên tiếng ở câu đầu tiên của mình, các câu sau chỉ hiện chữ. Công tắc `CHI_MO_DAU` trong `ma/chay_truyen.js`; giữ lại mọi tệp giọng cũ. Cảnh mới chỉ tạo giọng cho câu đầu của mỗi nhân vật; câu đầu nằm trong nhánh chọn thì mỗi nhánh một câu.
- Chỉ nhân vật chính có giọng. Giọng cần nhấn nhá: ghi lời dặn cách đọc vào `cach` cạnh `thieu`. Giọng Khuynh Thành: Julytus chốt 25/12/2026 kiểu trầm khàn, lười biếng (`kt_goc.wav`); ba câu 2.2 cắt thẳng từ tệp gốc này. Các câu sau tên `kt_...` tự nhân theo nó.
- Tranh QCBH có sẵn mà hợp thì dùng thẳng.
- **Bỏ TD1 Vỏ kiếm.** TD5 và 5.2 còn nhắc buổi tập kiếm, phải sửa; tính lại điểm thân.
- Tranh do Julytus tạo từ prompt; prompt phải kỹ ngay lần đầu, mẫu ở `tranh_dan_truyen.md`.

## Đang chờ
| Cảnh | Tranh | Lời |
|---|---|---|
| LL1, LL2 Lịch luyện (giữa 1.1 và TD2) | `tranh/ll.png`: Julytus sửa `xiangzhidianhuo` của QCBH bằng Gemini cho đúng tóc áo Tuyết Dao (bản gốc `nguon/gemini/ll.png`) | Đã nối vào `truyen/`, **lời chờ Julytus chơi thử rồi duyệt**. LL1 hẹn trong tông; LL2 mở ở vùng hoang gần tông nhất (đã mở mây), trước khi lại gần cô thì hỏi được đồng môn (`dm`, không có giọng: chỉ nhân vật chính có giọng), lại gần rồi thì thôi; **không tự đưa người chơi đi** (Julytus chốt 25/12/2026): bản đồ hiện dấu mặt Tuyết Dao kèm "!" ở nơi có chuyện (`ma/dau.js`, dùng cho mọi sự kiện), người chơi tự tới. Giọng đủ 5 câu, tạo bằng `giong_mau/giong_web.py` (trang VoxCPM, xếp hàng chừng 3 phút mỗi câu), kiểm lời bằng `giong_mau/chep_loi.py`. Thử: `bash kich_ban/chay.sh ll` |
| LL3 Nửa đêm (cùng đêm với LL2, trước TD2) | `ll3a` là `shuangshengbingdi19`, `ll3c` là `xuezhihua45` của QCBH; `ll3b` Julytus sửa `shuangshengbingdi2` bằng Gemini. Dựng bằng `cong_cu_song_nguyet/tranh_ll.py`, bỏ dấu sao bằng `xoa_sao.py` | Julytus chốt 25/12/2026. Mở ở nơi lịch luyện, thành một dòng riêng sau LL2, không tự bật. Trận yêu thú chỉ kể bằng tranh. `xong.LL3`: 0 nhóm lửa, 1 đứng canh (đều +1 thân), 2 lùi lại. Ở 0 và 1 cô tâm sự vì sao xa cách mọi người (`TAM_SU`: hồi nhỏ sư muội nắm tay cô rồi ốm lâu). Đủ giọng (25/12/2026), chờ Julytus nghe. Chơi thử: `choi_thu/nua_dem.bat`. Thử: `bash kich_ban/chay.sh ll` |
| TD2 Bát canh | Xong, `tranh/td2.png` (tranh cũ: `ban_cu/td2_cu.png`) | Đã duyệt, đã nối vào `truyen/`, mở bằng dòng "có chuyện" ở cột Trước mắt hoặc Trò chuyện, sau LL3. Giọng: đã có 2 câu, câu vị gừng là suy nghĩ nên không cần, `td_2b` tạo bằng trang VoxCPM. Chơi thử: `choi_thu/chuong1.bat`. Thử: `bash kich_ban/chay.sh td2` |
| TD3 Găng tay | Bỏ | **Bỏ hẳn** (Julytus chốt 25/12/2026). Các cảnh sau còn nhắc đôi găng (TD5, TD6, kết) phải sửa khi viết tới |
| TD4 Trước ngày giỗ | Dùng thẳng `shuangshengbingdi13` của QCBH, `tranh/td4.png` | Đã duyệt, đã nối vào `truyen/`, sau MO1 một tháng. Thử: `bash kich_ban/chay.sh td4` |
| MO1 Hai bài vị | Người dùng làm bằng Gemini từ tranh `jianzhiqian` của QCBH (bản đầu trông giống con gái), đã xóa logo, `tranh/mo1.png` | Đã nối vào `truyen/`, sau TD2 và **trước TD4** (TD4 kết bằng "Ngày mai là giỗ" nên phải là cảnh cuối chương 1). Chờ người dùng chơi thử. Chơi thử thẳng cảnh này: `choi_thu/mo1.bat`. Thử: `bash kich_ban/chay.sh mo1`. Mộ trưởng lão là NPC thật bậc trưởng lão, hình `npc/6110`; giọng nhân từ `giong_mau/mo_goc.wav`, tạo từ lời mô tả bằng `tao_goc.py` |
| 2.1 Lên đường | Không có tranh | Đã nối vào `truyen/`, ngay sau TD4, ở chỗ Mộ trưởng lão, ông và Tuyết Dao thay nhau nói |
| 2.2 Sương trắng | `2_2a`, `2_2b` lấy thẳng `chengzhen`, `xuezhihua6`; `2_2c` (Tuyết Dao nằm, làm lại 25/12/2026 từ `shuangshengbingdi20`, môi sửa bằng `sua_moi_2_2c.py`), `2_3` (Khuynh Thành) người dùng làm bằng Gemini; dựng bằng `cong_cu_song_nguyet/tranh_c2.py`, riêng `2_2c` bằng `tranh_ll.py` | Đã nối, gồm cả 2.3 cũ. Mở đầu theo `2.1`: đi cùng cô thì cô nói dạo này không khống chế được hàn khí nên ở ngoài cùng vài sư đệ, nhờ bạn vào quảng trường thắp hương (đừng viết là sư phụ không cho vào) (nên lúc cô phát bệnh bạn không ở bên), đi cùng đoàn thì chưa kịp sang tìm cô (Julytus chốt 25/12/2026). Mở ở tòa thành gần tông nhất. `xong['2.2']` 0 là cảm ơn, 1 là im lặng, KT1 cần đọc. Khuynh Thành (`kt`) được tạo khi xong 2.1, ở tông bên, hình đóng trong `mods/song_nguyet/hinh/` bằng `dong_hinh.py`; giọng từ `kt_goc.wav`. Chơi thử: `choi_thu/chuong2.bat`. Thử: `bash kich_ban/chay.sh c2` |
| Chương 3: 3.1, 3.2, KT1, TD5 | Đều lấy thẳng từ QCBH, dựng bằng `cong_cu_song_nguyet/tranh_c3.py` | Đã nối (Julytus chốt 25/12/2026), nối ngay sau chương 2, không chờ 1 năm. Xong 2.2 thì Khuynh Thành sang ở tông người chơi (`trip`), mặc áo viền lam `kt2`. TD5 mở sau KT1 chín ngày. **Tuyết Dao không hôn mê nữa, cô tự nhốt mình vì bệnh** (Julytus chốt 25/12/2026): 5.2 và TD6 trong kịch bản phải viết lại, chỗ nào nhắc hôn mê thì bỏ. Sau TD5 chuyện của cô đóng băng tới khi người chơi lên Trúc Cơ, tới thăm lúc nào cũng bị đuổi (`DUOI`); **cảnh lên Trúc Cơ chưa viết, bàn với Julytus trước**. Trong lúc chờ, chuyện Khuynh Thành đi tiếp. `xuezhihua32` đã dùng ở TD5, đêm phát bệnh 4.1 cần tranh khác. Bản đồ hiện dấu của mọi người đang có chuyện (`ma/dau.js`, tối đa 3). Nói dối ở KT1: `xong.KT1 === 2` (`lua: 'kt'`). Chơi thử: `choi_thu/chuong3.bat`. Thử: `bash kich_ban/chay.sh c3` |

### TD2
Thẻ tranh: "Bữa cơm đã tan từ lâu. Bát canh bên cạnh cô đã đóng băng." [Lại gần]
- TD: Đồ ăn vào tay ta thì nguội. Ta quen rồi, không cần để ý.
- Chọn 1 (Múc bát khác, đưa thìa tới miệng cô), +1 thân. Bạn: Tỷ đừng cầm. Há miệng ra. TD: Ngươi… còn ra thể thống gì nữa. TD: …Hóa ra canh này có vị gừng.
- Chọn 2 (Đặt bát canh nóng xuống rồi đi). TD: …Ngươi để quên bát canh này.

### STYLE và AVOID dùng chung
STYLE: minimalist black ink brush sketch, as few lines as possible, thick and thin uneven strokes with small gaps, flat mid-grey background, one flat darker grey tone, one soft blurred white glow behind the main subject, subtle paper grain, large empty space, match the simple line quality of the reference images but do not copy their content, 16:10 landscape, pure greyscale.
AVOID: hatching, stitches, scars, many folds, rubber gloves, extra fingers, extra hands, visible faces, color, blue tint, text, border, signature, sliding doors, paper screens, Japanese kimono, obi, realistic rendering, comic book style, clean digital line art.

## Việc sau đó
- Thêm hành động `giu` vào mod: sau mỗi lần thời gian trôi, dựng lại nhân vật truyện nếu chết hoặc đi lạc (mẫu ở `thu_ky_thuat/mod_thu.js`). `menhDo = []` làm cảnh giới đứng yên nên mod phải tự nâng theo chương.
- Lược lời kể trong `nguon/kich_ban.txt` theo cách thẻ tranh, xuất lại docx bằng `nguon/xuat_kich_ban.js`.
- 9 cảnh tranh còn lại trong kịch bản: 4.1, 5.1, 5.4, 6.1, 6.2, 7.1, 7.2, KE5, KE6.

## Dựng lại chỗ làm việc
Nhánh này chỉ có phần Song Nguyệt. Cần thêm: bản cài game, Node, Python (venv có Pillow), và cả thư mục `xuong_chan_dung/` của máy cũ nếu muốn làm Quỷ Cốc Dị Dung.
1. Chép `xuong_chan_dung/` của nhánh này đè vào chỗ cũ.
2. Bản game để thử: đặt thư mục này trong thư mục cài game (cần `../resources/app.asar`), chạy `python cap_nhat_game.py --chi-tai`, ra `moc_game/ban_game/`. Không có cờ đó thì nó kiểm cả Quỷ Cốc Dị Dung, mà mã phần ấy không có trên nhánh này.
3. Thư mục tạm (đặt biến `SN_TAM`, mặc định `moc_game/sn_tam`): giải nén `chan_dung.zip` của nhánh `chan-dung-tao-hinh` vào `gop/mods/chan_dung/`, chép `du_lieu/` của nhánh ấy vào `gop/du_lieu/`.
4. Thử: `bash kich_ban/chay.sh`. Quay video: `quay54.sh`, cần `imageio-ffmpeg` cài vào `$SN_TAM/ff`.
5. Giọng: `giong_mau/nhan_giong.py` nhân giọng từ `tuyet_dao_goc.wav`; mô hình Qwen3-TTS-12Hz-1.7B-Base phải tải lại.
6. Xóa dấu Gemini: `cong_cu_song_nguyet/xoa_dau.py`, dùng cho ảnh gốc 2560x1600 và góc dưới bên phải trống.
- 2.x: hình Khuynh Thành người dùng chọn ở `asset/3691209881` (24-25/12/2026): `nu_226454077` áo trắng điểm vàng cho chương 2, `nu_226454076` áo trắng viền lam cho cảnh xử án. Tranh tham chiếu ở `moc_game/tham_chieu/chuong2/`.
- Tranh QCBH đề xuất cho chương 4 tới 7: `moc_game/tham_chieu/chuong3/de_xuat_chuong4_7.jpg` (không vào git). Tên tranh: 4.2 `xuezhihua13`, KT4 `xuezhihua40`, KT7 `shuangshengbingdi18` và `heipaozhengduo1`, 6.2 `shuzhihua38`, TD9 `xuezhihua22`, CH2 `shuangshengbingdi32`, 7.1 `shuangshengbingdi38`; 7.2 cần tranh riêng.

## Chốt thêm 25/12/2026

- Thẻ tranh: chỉ bấm đúng nút mới qua; bấm vào tranh hay nền thì không (khung thoại vẫn chạm đâu cũng tiếp).
- 3.2 viết lại: thẻ biệt viện trước, quản sự giao việc sau; "Sao lại là ta?" → "Vì những người khác đều đã từ chối rồi."
- KT1, nếu ở 2.2 đã im lặng: thêm lượt chọn phụ (`phu: 1`, không ghi vào `xong`) để cảm ơn muộn hoặc vẫn im. Thử bằng `choi_thu/im_lang.bat`.
- Dòng "Thăm Mộ Tuyết Dao" không có dấu "!"; cô có chuyện mới thì dòng chuyện mới có "!" hiện thay.
- `kich_ban/c3.mjs` có `PHAN=1`, `PHAN=2` để chạy song song.

## Chương 4 Lò than (Julytus chốt 25/12/2026)

- 4.1 (30 ngày sau KT1), 4.2 (10 ngày), KT2 (15 ngày, chỉ khi `xong['4.1'] === 0`), KT3 (30 ngày), KT4 (30 ngày). **Mọi sự kiện phải có giãn cách, không nối liền nhau** (Julytus chốt 25/12/2026); hạn 49 ngày đã bỏ, đổi thành "một thời gian". Tranh `xuezhihua34`, `47`, `21`, `40`, dựng bằng `cong_cu_song_nguyet/tranh_c4.py`.
- `neu` đặt ở cả sự kiện: không thỏa thì bỏ qua, sự kiện sau nối vào cái đứng trước nó.
- `ghi: 1` ở thẻ tranh có nhiều nút: là lượt chọn chính, ghi vào `xong` (KT3).
- Chơi thử: `choi_thu/chuong4.bat`; thêm `set BO_CHAY=1` thì coi như ở 4.1 đã chạy đi. Thử: `kich_ban/c4.mjs`, `PHAN=1` ở lại, `PHAN=2` chạy đi.
- Tranh `4_1`, `kt3`, `kt1` người dùng làm lại bằng Gemini (25/12/2026) vì tranh QCBH vẽ người khác (tóc trắng, trâm lá); bản gốc ở `nguon/gemini/`, dựng bằng `cong_cu_song_nguyet/tranh_kt.py`. Khuynh Thành luôn: tóc đen, trâm hoa bạc, dải lụa, áo trắng cổ cao, đai đen. `kt4` (nắm tay) giữ tranh QCBH theo ý Julytus.

## Chương 5, nửa đầu (Julytus chốt 25/12/2026)

- 5.1 (30 ngày sau KT4, ở thư phòng trong tông, không xuống rìa thành), KT5 (15 ngày), KT6 (30 ngày). `xong['5.1'] === 0` là đã thấy Mộ trưởng lão đốt giấy.
- Nửa sau (Tuyết Dao ra khỏi phòng, 5.3, TD7, 5.4) **chờ người chơi lên Trúc Cơ**, chưa viết, bàn với Julytus trước. Khuynh Thành ở lại sau khi cứu xong người vì còn cuộc hẹn mồng ba và buổi hỏi tội.
- Áo hồng `kt3` (`226454075`) chỉ mặc trong KT5 và HD: `ao` trong `truyen/nhan_vat.js` là danh sách, có `sau` hoặc `canh`. Người hầu (`hau`) chỉ có tiếng, không hiện hình.
- Tranh `5_1c` (Mộ trưởng lão đốt giấy) và `kt6` người dùng làm bằng Gemini, dựng bằng `tranh_kt.py`.
- Mọi cửa sổ chơi thử bỏ hết giãn cách và có nút "◀ sự kiện ▶" để lùi hoặc sang sự kiện tiếp theo (`choi_thu/thanh_thu.js`, chỉ ghép vào bản chép để thử, không vào mod).
- Chơi thử: `choi_thu/chuong5.bat`. Thử: `kich_ban/c5.mjs`, `PHAN=1`, `PHAN=2`.

## Hẹn Trúc Cơ ở 1.1 (Julytus chốt 25/12/2026)

- Cuối 1.1, sau câu đáp của cả ba ngả, Tuyết Dao dặn theo cảnh giới (`CAN_DAN`): chưa Trúc Cơ (kể cả Phàm Nhân, nên đừng nói "Luyện Khí") thì dặn tu luyện, lên Trúc Cơ mới được đi lịch luyện; đã Trúc Cơ thì khen tư chất và bảo chuẩn bị đi. LL1 chỉ mở khi người chơi đã Trúc Cơ (`canh_gioi: 2`) và đủ một tháng sau 1.1, nên cả cốt truyện từ LL1 trở đi nằm sau Trúc Cơ.
- `duoi: 2`, `tu: 2`: bước theo cảnh giới. Câu "Ngươi mới tới nên chưa biết" ở LL2 giữ nguyên theo ý Julytus. Kiếp ghi `hen: 1` khi cô đã hẹn, chỉ khi đó LL1 mới có câu "Nhanh hơn ta tưởng" (`da_hen: 1`).
- **Chưa chốt:** nửa sau chương 5 không còn dùng được mốc "chờ Trúc Cơ" (ai tới đó cũng đã Trúc Cơ). Đề xuất: một năm sau KT6, hoặc chờ cảnh giới kế tiếp. Hỏi Julytus khi viết tới.
- Khoảng nghỉ cộng 10 tháng "cho kịp ngày giỗ năm đầu" không còn đúng, vì người chơi có thể mất nhiều năm mới Trúc Cơ. Khi viết tiếp đừng nhắc đây là lần giỗ đầu tiên từ ngày nhập môn.

## Dáng Tuyết Dao trong tranh

Tóc đen dài xõa, búi nhỏ có mũ bạc, áo trắng cổ kín, tay dài. Prompt sửa tranh ra đúng ngay lần đầu (Julytus khen 25/12/2026): gửi tranh cần sửa trước, ảnh mẫu nhân vật sau; ghi CHANGE ONLY, KEEP EXACTLY, STYLE identical to the first image, AVOID. Hai prompt đó: `cot_truyen/prompt_dem_lich_luyen.md`, ảnh mẫu: `nguon/gemini/mau_tuyet_dao.png`.

## Khuynh Thành theo về để điều tra (Julytus chốt 25/12/2026)

- Ở 2.2 bà nhận ra Tuyết Dao cũng hàn thể, thắc mắc sao cô sống được tới giờ, lấy cớ chữa đệ tử để theo về. Bà tới tìm chân tướng, không phải để chịu tội.
- 3.1 (đổi tên thành Không cho gặp, bỏ hẳn phần xét hỏi): năm ngày liền bà xin gặp Tuyết Dao, lần nào Mộ trưởng lão cũng lấy cớ cô không muốn gặp ai. 3.2: bà chỉ đích danh người chơi mang trà. 4.2: bà hỏi Tuyết Dao có đeo vật gì không; người chơi bắt đầu lo nếu bà lấy lại thì sư tỷ ra sao.
- **Bỏ cảnh 5.1 Lời ghi giả** (Julytus chốt 25/12/2026); tranh cất ở `ban_cu/tranh_bo/`. 5.3 và 5.4 trong kịch bản gốc dựa vào nó nên phải viết lại.
- Khuynh Thành cố ý kéo dài thời gian ở lại tông và ngày một thân với người chơi. Câu "ngồi đợi họ hỏi tội" ở KT6 phải sửa theo, chờ Julytus duyệt lời.
- Thứ tự cũ ở mục này đã đổi, xem mục cuối.

## Những ngày Khuynh Thành ở ngoài, tới lúc bà về (Julytus chốt 25/12/2026)

- Thứ tự: KT3, KT5 Áo hồng, `HD` Hội đèn, KT6 Ván cờ, `DG` Đấu giá, KT4 Chén trà rơi, `CT` Chén trà còn ấm. Mỗi cảnh cách nhau một tháng. Sau `CT` bà về tông bên (xóa `trip` trong `ma/hanh_dong.js`).
- KT4 cần 3 điểm thân, chỉ tính các cảnh trước nó. Chưa đủ thì bỏ qua hẳn, `CT` mở hai tháng sau `DG`.
- Ở `CT` bà tặng một công pháp có sẵn của game, hợp linh căn và cảnh giới người chơi (`ma/tang.js`). Không được khóa Tỉ thí.
- Cuối `KT5` bà hẹn đi hội đèn ("Ta xuống trước. Ngươi liệu mà tới."), nên tới `HD` bà đã ở thành. `KT1` mở ngay sau 3.2, không chờ (Julytus chốt 27/12/2026, phát hành ở 0.5.0).
- `HD` mở ở tòa thành của chương 2, nơi cả thành chết hai mươi năm trước: tên bà viết trên đèn là tên những người ấy, chưa nói ra, để dành cho cảnh Cuốn sổ tên.
- `DG`: bà mua viên Ôn Dương Đan cho người chơi mang về cho sư tỷ, trong khi bà cũng cần nó. Viên đan **người chơi còn giữ**, để dành cho một sự kiện sau (Tuyết Dao phát bệnh nguy cấp); chỉ có trong truyện, không thành vật phẩm. Đã xong `DG` là đang có đan.
- `CT`: "Câu hỏi hôm nay, ta để dành. Lần sau gặp, ngươi phải trả lời thật." Lần gặp lại phải dùng câu này. Bà đã thôi ý định gặp Tuyết Dao.
- Tranh lấy từ QCBH, dựng bằng `cong_cu_song_nguyet/tranh_c5.py`. Chơi thử: `choi_thu/hoi_den.bat`, `dau_gia.bat`, `chia_tay.bat`.
- Còn lại của chương 5: xem mục cuối.

## Chương 5, nửa sau (từ 26/12/2026)

- **Julytus chốt:** chuyện của Tuyết Dao chỉ mở lại khi người chơi từ **Trúc Cơ Đại viên mãn** trở lên (`canh_gioi: 2, tieu: 3`), cách `CT` hai tháng. Mốc này thay cho mọi chỗ "chờ Trúc Cơ" ở trên. Cảnh đầu là `DC` Đêm cửa mở, hai ngả (lời đã duyệt): nút 0 vẫn tiến vào, đưa Ôn Dương Đan (hết đan, +1 thân); nút 1 chịu đợi, **còn giữ đan** (`xong.DC === 1`), cô không nói gì, sáu tháng sau tự ra (`DC2` Cửa tự mở). Cả hai ngả đều thấy miếng ngọc trên cổ cô. Mộ trưởng lão không có mặt.
- `DC`, `DC2` đã nối vào `truyen/`, đã phát hành ở 0.4.0 (27/12/2026), đã có giọng (`td_dc`, `td_dc2`, 26/12/2026). Tranh lấy từ QCBH (`tranh_c5.py`), cửa và trong phòng dùng lại `td5a`, `td5d`. Không cho hai người nắm tay: để dành cho TD9. Chơi thử: `choi_thu/dem_cua_mo.bat`. Thử: `bash kich_ban/chay.sh dc`. Tranh miếng ngọc `dc_c` làm bằng Gemini theo `prompt_dc.md` (áo kín cổ), giữ ánh xanh của ngọc.
- Trước `DC`, chưa đủ cảnh giới thì câu đuổi đầu tiên là "Chưa tới Trúc Cơ Đại viên mãn thì đừng bước qua cửa này." (`duoi_cg`, không giọng). Đã phát hành ở 0.4.0 (27/12/2026).
- `TD6` Hai bước (lời đã duyệt): một tháng sau `DC` (ngả đưa đan) hoặc `DC2` (ngả đợi), lời đầu khác theo ngả. Người chơi biết miếng ngọc mà chưa nói ra. Giọng `td_6a`, `td_6b`. Tiếp theo: Mộ trưởng lão tìm tới (Lời khẩn cầu).
- Tới thăm sau `DC`: đã đưa đan thì gặp cảnh nhỏ `ngu`; chịu đợi thì `cho` (đáp qua cửa) tới `DC2`, sau đó là câu của game. Từ `TD6` thì luôn là câu của game.
- **Đề xuất, Julytus chưa chốt:** bỏ 5.2, 5.3; tiếp theo là Lời khẩn cầu (5.4), Ấm trà đóng băng (TD7), Cuốn sổ tên (KT7, bà quay lại hỏi câu để dành). Hứa giữ kín cho Mộ trưởng lão thì truyện vẫn đi tiếp, tính là lừa Tuyết Dao. Hai bát thuốc (TL1) dời sang chương 7.

## Kỉ niệm (Julytus chốt danh sách, thứ tự và khoảng cách 26/12/2026)

Nằm giữa `TD6` và Lời khẩn cầu, mã ở `truyen/ki_niem.js`. Số tháng là khoảng cách với cảnh trước; Julytus dặn cảnh nào cũng phải cách nhau.

1. `XN` Xuống núi (sư tỷ, 1 tháng): xiên hồ lô cô cất mãi không ăn. Đã dựng.
2. `TB` Lá thư một dòng (sư tỷ, 1): thư "Còn sống không?", cô hơi ghen. Đã dựng.
3. `CD` Câu để dành (Khuynh Thành, 1), ở tông của bà: dùng câu hỏi để dành ở `CT`. Đã dựng.
4. `BK` Bài kiếm hai người (sư tỷ, 2), đã dựng: chiêu sai thành chiêu của riêng hai người; sau này phải múa một mình.
5. `TH` Trốn họp (Khuynh Thành, 1), đã dựng: bà bỏ họp trưởng lão, kéo người chơi lên mái nhà.
6. `NT` Người tuyết (sư tỷ, 2), đã dựng: hai người tuyết cách hai bước, hôm sau sát nhau; mùa xuân chỉ còn một.
7. Đường kim lệch `DK` (Khuynh Thành, 1), đã dựng: bà vá áo, xấu mà cấm chê.
8. `MN` Miếng ngọc nguội dần (sư tỷ, 1), đã dựng: cô kể ngọc do sư phụ cho từ nhỏ, dạo này yếu đi. Thay cảnh Bát mì của sư phụ, Julytus bỏ 26/12/2026.
9. `NC` Nước cờ cuối (Khuynh Thành, 1), đã dựng: bà không chịu thắng, "Đánh xong rồi, ngươi còn cớ gì mà tới?".
10. `HN` Hội đèn năm sau (Khuynh Thành, 1), đã dựng: nối câu cuối của `HD`; thả đèn viết tên bà.
11. `DU` Điều ước (sư tỷ, 1), đã dựng: đêm sao băng, miếng ngọc tối đi một nhịp, dẫn vào Lời khẩn cầu.

- Tông của Khuynh Thành do game chọn, viết `{tong_kt}`, đừng viết "Bắc Minh".
- Tranh: `cong_cu_song_nguyet/tranh_kn.py`; Các tranh mới vẽ lại bằng Gemini theo `prompt_ki_niem.md`, gửi tự động bằng `ve_loat.sh` và `gemini.ps1` (chạy ngầm, tự xóa khung chat). Người và đồ vật không được nét hơn nền: `mem_net.py`. `du_b` lấy từ `dc_c`. Thử: `bash kich_ban/chay.sh ki_niem`. Chơi thử: `choi_thu/ki_niem.bat`, từ Đường kim lệch: `ki_niem_2.bat`, từ Miếng ngọc nguội dần: `mieng_ngoc.bat`.

## Bí mật của miếng ngọc (mã ở `truyen/bi_mat.js`)
- `LK` Lời khẩn cầu, một tháng sau `DU`: người chơi tự đi hỏi Mộ trưởng lão miếng ngọc có phải của Khuynh Thành không. Ông nhận đã trộm, xin giữ kín. Không có nút chọn, không còn đoạn hòm giày (tranh `lk_b` bỏ).
- `AT` Ấm trà đóng băng, một tháng sau `LK`: nói thật (nút 0) hay giấu sư tỷ (nút 1, `lua: 'td'`, về sau phải trả giá). Cả hai ngả cô vẫn đeo ngọc.
- Julytus chốt lời cả ba cảnh `MN`, `LK`, `AT` và duyệt bốn tranh `mn_a`, `at_a`, `at_b`, `at_c` ngày 26/12/2026. Đã phát hành ở 0.4.0 (27/12/2026): mã nút của các cảnh từ `DC` tới `AT` không đổi, không dùng lại, không bỏ. Giọng `td_mn`, `mo_lk`, `td_at` đã gắn.
- Tiếp theo: Cuốn sổ tên, cách ít nhất một tháng. Dòng để trống như kịch bản gốc ("Bé gái, chừng năm tuổi, nhà cuối phố. Không tìm thấy xác."); người chơi khớp với câu "Đêm ấy ta nhặt được Tuyết Dao". Lời phải gửi duyệt.

## Khóa tình duyên (Julytus chốt 26/12/2026)
- Người chơi chưa được kết giao, tỏ lòng, ngỏ ý với Tuyết Dao, Khuynh Thành, Mộ trưởng lão. Mã ở `ma/duyen.js`: giấu nút trên thẻ người, sự kiện của game có gắn tình ý hay hôn phối thì gỡ sau khi sự kiện xong. Hảo cảm giữ nguyên.
- **Chặn từ gốc (Julytus dặn 27/12/2026):** game không tự gắn được tình ý, bằng hữu, đạo lữ, hôn phối cho ba người. Dùng hai cửa có sẵn của game `bondBlockers` và `marriageHooks.gate` (`chanTuGoc` trong `ma/duyen.js`); gỡ sau chỉ còn là lưới phòng hờ. NPC khác vẫn cưới nhau như thường.
- **Hai nhân vật beta (Hàn Nguyệt Sương, Thư Nguyệt Dao) đã bỏ hẳn.** Kiếp cũ còn hai người ấy thì `ma/bo_cu.js` xóa khỏi kiếp, rồi gặp Tuyết Dao như kiếp mới. Mã, lời và 44 tệp tiếng cũ cất ở `cot_truyen/bo/beta/`. Khi phát hành phải ghi rõ.
- Kiếp cũ đã là bằng hữu, có tình ý hoặc đã cưới: đưa về Quen biết. Khi phát hành phải ghi rõ trong `moi.json` và README.
- Mở khóa: ghi `mo_duyen: '<mã cảnh>'` cho từng người ở `truyen/nhan_vat.js`. **Chưa chọn cảnh nào**, bàn với Julytus trước. Thử: `bash kich_ban/chay.sh duyen`.

## Bản 0.5.0, đã phát hành (27/12/2026)

- Quà tu luyện của Khuynh Thành: `qua` ở KT2, TH (tu vi 18%), KT6 (đan tu vi), NC (đan đột phá); `BU` đưa bù cho kiếp đã qua. Thử: `bash kich_ban/chay.sh qua`.
- `DC`: câu đầu của Tuyết Dao đổi thành "Đừng vào! Ta cần thêm thời gian… Ngươi đừng vào!", giọng hét (Julytus chọn bản E). Tạo bằng IndexTTS-2, mức cảm xúc giận 0,45, buồn 0,1, sợ 0,6, nâng to 1,8 lần: cách này ra tiếng hét tốt hơn lời dặn đọc. Giọng cũ: `giong_mau/tieng_bo/td_dc_040.mp3`.
- Bốn kỉ niệm mới: lời ở `nhap_4_ki_niem.md` (đã duyệt), tranh theo `prompt_4_ki_niem.md` (chờ duyệt). Kế hoạch chung: `ke_hoach_tiep.md`.

## Bản tiếng Anh (Julytus dặn 27/12/2026, phát hành trong 0.5.1)

- Mọi câu ở `truyen/tieng_anh.js`, khóa là câu tiếng Việt. Viết hay sửa câu nào cũng phải dịch, `kiem_ma.mjs` báo câu thiếu. Tên: Mu Xueyao, Ji Qingcheng, Elder Mu (Julytus chốt), tên NPC trong kiếp đổi theo tiếng của game.
- Thử: `bash kich_ban/chay.sh tieng_anh`.

## Ghé thăm bất ngờ (Julytus chốt 27/12/2026, phát hành ở 0.5.0)

- Lời ở `truyen/tham_hoi.js`, lúc tới ở `ma/ngau.js`. Không ghi vào `xong`, không cộng điểm thân.
- Hỏi thăm: thương nhẹ 20%, thương nặng 50%, hai lần hỏi thăm hoặc trả thù cách nhau ít nhất một năm (Julytus chốt 27/12/2026); cho đan trị thương theo cảnh giới. Trả thù: 50% khi có mối thù mới (`run.grudges` của game, chỉ có ở kiếp Thế giới sống); để đi thì một tháng sau về, kèm linh thạch. Ghen: 40%, mỗi năm một lần. Ba loại chỉ mở khi vào tông, thành, trấn, kinh đô.
- Tuyết Dao tới từ `TD2` tới trước `2.1`, rồi từ `TD6`; Khuynh Thành từ `KT3` tới trước `CT`, rồi từ `CD` (giữa hai cảnh ấy bà và người chơi chưa gặp lại nhau, túi quà `BU` cũng chờ tới sau `CD`). Ghen: cô từ `TD6`, bà từ `CD`, và lần gặp gần nhất phải là với người kia. **Viết cảnh mới mà Tuyết Dao giận hay xa cách thì phải sửa `DI_DUOC`.**
- Kẻ thù là NPC thật, mod không đổi gì ở người ấy, nên lời không kể là chết hay tàn phế.
- `hoi_kt0` (núi lọ đan) đã bỏ theo lời Julytus 27/12/2026, tranh gốc còn ở `nguon/gemini/gt_kt_hoi2*`, giọng ở `giong_mau/tieng_bo/`.
- 12 tranh `gt_*` vẽ riêng (Julytus duyệt 27/12/2026, không dùng ảnh cũ), prompt ở `prompt_ghe_tham.md`, dựng bằng `tranh_kn.py`; 5 cảnh `hoi_td2`, `hoi_kt2`, `thu_td1`, `thu_kt1`, `ve_td1` không có tranh. Chơi thử: `choi_thu/ghe_tham.bat` (nút ◀ ▶ đi qua đủ 17 cảnh). Thử: `bash kich_ban/chay.sh ngau`; các bài khác được `chay.sh` tắt phần này bằng `song_nguyet:tat_ngau`.

## Mạch Ba viên sỏi (Julytus bảo đưa vào mod 02/01/2027, bản 0.6.0)

- 13 cảnh ở `truyen/ba_vien_soi.js`: DD BV DH BVS (XA BB chỉ khi nói dối hai lần) BMN BT CGD TDH CCH BTT. Truyện dừng ở Báo tin, đoạn sau Julytus đang viết.
- Từ `BMN` Tuyết Dao mất tích (`matTich` ở `ma/tien_trinh.js`): cô không ghé thăm, không ai ghen, Khuynh Thành chỉ ghé lại sau `BTT`, tông bị diệt thì không mở `DT`. **Viết cảnh tìm thấy cô thì phải sửa `matTich`.**
- Nói dối hai lần: `AT` nút 1 rồi `BVS.noi_that` nút 1. Ngả ấy không có lượt ôm cô, `xong.BVS` ghi 2.
