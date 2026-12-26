// Tới thăm Mộ Tuyết Dao lúc cô không có chuyện: cảnh nhỏ xem lại được, không ghi vào xong. Cách viết một bước: đầu index.js.
const CANH = {
  cua: { // từ 2.2 tới TD5: bấm Trò chuyện với cô mà không có sự kiện nào thì gặp cánh cửa này
    ten: 'Cửa khóa', ai: 'td', lap: 1, vang: 1,
    buoc: [{ tranh: 'td5a', ke: 'Cửa khóa chặt. Bạn gọi mấy tiếng, không ai trả lời.', nut: 'Quay về' }],
  },
  cho: { // ở DC đã chịu đợi: từ đó tới DC2
    ten: 'Đợi ngoài cửa', ai: 'td', lap: 1, an: 1,
    buoc: [{ tranh: 'td5a', ke: 'Cửa vẫn khóa. Bạn gõ nhẹ, đứng đợi.', nut: 'Gọi cô' }, { noi: ['td', 'Vẫn chưa được.'] }],
  },
  ngu: { // ở DC đã đưa đan: từ đó tới TD6
    ten: 'Cửa không khóa', ai: 'td', lap: 1, vang: 1,
    buoc: [{ tranh: 'td5a', ke: 'Cửa không còn khóa nữa. Bên trong, cô đang ngủ rất say.', nut: 'Khẽ quay về' }],
  },
};
/** Bị đuổi: từ TD5 tới DC, mỗi lần tới thăm là một câu, lần lượt. Tệp có sẵn. */
export const DUOI = [['Còn tới làm gì? Không hiểu lời ta nói sao?', 'xuenv011'], ['Ngươi… sao lại tới nữa rồi?', 'xuenv008'], ['Cứ chạy tới đây mãi, không cần mạng nữa à?', 'xuenv006'], ['Ngươi cút đi.', 'ai_cut_di']]
  .map(([cau, tep], i) => { const k = `duoi${i}`; CANH[k] = { ten: 'Bị đuổi', ai: 'td', lap: 1, an: 1, buoc: [{ tranh: 'td5d', ke: 'Cô vẫn ngồi trong góc, không ngẩng lên.', nut: 'Gọi cô' }, { noi: ['td', cau, tep] }] }; return k; });

/** Chưa tới cảnh giới mà DC đòi thì có thêm câu này, nghe đầu tiên, để người chơi biết phải làm gì. Không có giọng. */
export const DUOI_CANH_GIOI = 'duoi_cg';
CANH[DUOI_CANH_GIOI] = { ten: 'Bị đuổi', ai: 'td', lap: 1, an: 1, buoc: [{ tranh: 'td5d', ke: 'Cô vẫn ngồi trong góc, không ngẩng lên.', nut: 'Gọi cô' }, { noi: ['td', 'Chưa tới Trúc Cơ Đại viên mãn thì đừng bước qua cửa này.'] }] };

export default CANH;
