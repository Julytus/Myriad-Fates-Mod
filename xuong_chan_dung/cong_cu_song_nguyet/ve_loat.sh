# Vẽ lần lượt nhiều tranh bằng gemini.ps1: bash cong_cu_song_nguyet/ve_loat.sh <tên> ...   prompt ở moc_game/gemini/<tên>.txt, ảnh kèm ở <tên>.anh; .anh trống thì gửi tiếp trong cuộc trò chuyện vừa rồi. Ra moc_game/gemini/<tên>.png
# Mỗi tranh chừng một phút, chạy ngầm, không chiếm màn hình. Hỏng thì thử lại một lần; ảnh trùng một ảnh đã có là tải nhầm, tính là hỏng.
# Tranh kế tiếp không gửi tiếp vào cuộc trò chuyện đó nữa thì xóa nó, kể cả cuộc hỏng (chỉ xóa cuộc công cụ này tạo).
cd "$(dirname "$0")/.." || exit 1; P="powershell.exe -NoProfile -STA -ExecutionPolicy Bypass"; T=cong_cu_song_nguyet/gemini.ps1; hong=0
mot() { G=moc_game/gemini/$1; a=$(cat $G.anh); M=""; [ -n "$a" ] && M="-Moi -Anh $a"; rm -f $G.png
  timeout 300 $P -Command "& ./$T -Viec gui -Loi $G.txt $M" > $G.log 2>&1; grep -aq "ĐÃ GỬI" $G.log || return 1
  n=$(($(grep -a "Số ảnh trước" $G.log | grep -o "[0-9]*" | tail -1) + 1)); timeout 400 $P -File $T -Viec lay -Ra $G.png -Cho 220 -Thu $n >> $G.log 2>&1 || { grep -aqE "CHỈ TRẢ CHỮ|CHƯA CÓ ẢNH" $G.log && return 1; timeout 200 $P -File $T -Viec lay -Ra $G.png -Cho 20 -Thu $n >> $G.log 2>&1 || { grep -aq "CHƯA CÓ ẢNH" $G.log && return 1; return 3; }; }
  m=$(md5sum < $G.png); for f in moc_game/gemini/*.png moc_game/gemini/cu/*.png; do [ "$f" != "$G.png" ] && [ "$(md5sum < "$f")" = "$m" ] && { rm $G.png; echo "tải nhầm ảnh $f" >> $G.log; return 1; }; done; return 0; }
don() { for m in $(tr -d '\r' < moc_game/gemini/da_tao.txt); do timeout 200 $P -File $T -Viec xoa -Ma $m 2>&1 | grep -av "^ĐÃ XÓA"; done; }
# mot trả 3: ảnh đã vẽ mà chưa tải về được. Dừng hẳn, giữ cuộc trò chuyện, lấy sau bằng gemini.ps1 -Viec lay
while [ $# -gt 0 ]; do t=$1; shift; mot $t; k=$?; if [ $k = 1 ]; then sleep 5; [ -n "$(cat moc_game/gemini/$t.anh)" ] && don; mot $t; k=$?; fi
  if [ $k = 0 ]; then echo "xong $t"; else echo "HỎNG $t: $(tail -2 moc_game/gemini/$t.log | tr '\n' ' ' | cut -c1-300)"; hong=1; fi; [ $k = 3 ] && { echo "Ảnh còn trên Gemini, chưa xóa cuộc trò chuyện"; exit 3; }
  if [ $# -eq 0 ] || [ -n "$(cat moc_game/gemini/$1.anh)" ]; then don; fi; done; exit $hong
