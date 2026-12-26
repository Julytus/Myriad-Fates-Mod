# Vẽ tranh bằng cửa sổ Gemini người dùng đang mở trong Chrome, qua bộ trợ năng của Windows (không cần tiện ích). Chỉ dùng khi Julytus cho phép.
# powershell -File cong_cu_song_nguyet/gemini.ps1 -Viec gui -Loi <tệp .txt chứa prompt> [-Anh <ảnh1>,<ảnh2>] [-Moi]    dán ảnh, dán prompt, gửi. -Moi: mở cuộc trò chuyện mới trước
# powershell -File cong_cu_song_nguyet/gemini.ps1 -Viec lay -Ra <tệp .png> [-Cho 150]                             chờ vẽ xong, tải ảnh mới nhất về. -Thu 2: chờ tới khi cuộc trò chuyện có đủ hai ảnh
# powershell -File cong_cu_song_nguyet/gemini.ps1 -Viec xem                                                        liệt kê nút đang có, không bấm gì
# powershell -File cong_cu_song_nguyet/gemini.ps1 -Viec xoa [-Ma <mã trong địa chỉ>]                              xóa cuộc trò chuyện đang mở (hoặc cuộc có mã đó), chỉ khi công cụ này đã tạo ra nó: mã có trong moc_game/gemini/da_tao.txt
# Chạy ngầm (Julytus dặn 26/12/2026: không đè lên màn hình làm việc): cửa sổ Gemini được đẩy ra ngoài mép, chỉ chạm 3 điểm ảnh ở góc dưới trái (thu nhỏ hay bị che kín thì Chrome cho trang ngủ), xong thì trả chỗ cũ và thu nhỏ.
# Không gõ phím, không dùng bộ nhớ tạm. Chrome giành tiêu điểm thì trả ngay về cửa sổ đang dùng; việc dễ giành thì chờ người dùng ngừng tay 1,5 giây mới làm. Người dùng đang mở chính cửa sổ Gemini thì dừng.
# Không đụng tới tab, cuộc trò chuyện hay cài đặt khác.
param([string]$Viec = 'xem', [string]$Loi, [string[]]$Anh = @(), [string]$Ra, [int]$Cho = 150, [int]$Thu = 1, [string]$Ma, [switch]$Moi, [switch]$Xem, [switch]$Thunghiem)
$ErrorActionPreference = 'Stop'; trap { "LỖI: $_"; exit 1 } [Console]::OutputEncoding = [Text.Encoding]::UTF8
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Windows.Forms
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text; using System.Threading; using System.Diagnostics;
public static class G {
  [StructLayout(LayoutKind.Sequential)] public struct WP { public int length, flags, showCmd, minX, minY, maxX, maxY, l, t, r, b; }
  [StructLayout(LayoutKind.Sequential)] struct LI { public uint s, t; } delegate bool CB(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow(); [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h); [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h); [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool GetWindowPlacement(IntPtr h, ref WP p); [DllImport("user32.dll")] public static extern bool SetWindowPlacement(IntPtr h, ref WP p); [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int w, int c, uint f);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, IntPtr p); [DllImport("user32.dll")] static extern bool AttachThreadInput(uint a, uint b, bool c); [DllImport("kernel32.dll")] static extern uint GetCurrentThreadId();
  [DllImport("user32.dll")] static extern bool GetLastInputInfo(ref LI l); [DllImport("user32.dll")] static extern bool EnumWindows(CB c, IntPtr l); [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint c); [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i); [DllImport("user32.dll")] static extern int SetWindowLong(IntPtr h, int i, int v); [DllImport("user32.dll")] static extern bool SetLayeredWindowAttributes(IntPtr h, uint k, byte a, uint f);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr SendMessage(IntPtr h, uint m, IntPtr w, string l); [DllImport("user32.dll")] static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l); [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string t);
  public static int Nghi() { var l = new LI(); l.s = 8; GetLastInputInfo(ref l); return (int)((uint)Environment.TickCount - l.t); }
  // Tra: đưa tiêu điểm về cửa sổ thường nằm trên cùng, trừ Gemini
  public static void Tra(IntPtr gem) { IntPtr d = IntPtr.Zero; EnumWindows((h, l) => { if (h == gem || !IsWindowVisible(h) || IsIconic(h) || GetWindow(h, 4) != IntPtr.Zero || (GetWindowLong(h, -20) & 0x88) != 0 || GetWindowTextLength(h) == 0) return true; int an; DwmGetWindowAttribute(h, 14, out an, 4); if (an != 0) return true; d = h; return false; }, IntPtr.Zero); if (d == IntPtr.Zero) return; uint me = GetCurrentThreadId(), t = GetWindowThreadProcessId(GetForegroundWindow(), IntPtr.Zero); AttachThreadInput(me, t, true); SetForegroundWindow(d); AttachThreadInput(me, t, false); }
  [DllImport("user32.dll")] static extern int GetWindowTextLength(IntPtr h); [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int a, out int v, int n);
  static volatile bool chay; static Thread th; public static long Mat; public static int Lan, Lo; public static IntPtr Hop;
  // Canh ... Thoi: Gemini hay hộp chọn tệp của nó lên trên cùng thì trả tiêu điểm ngay; hộp chọn tệp thì làm trong suốt từ trước lúc nó hiện. Mat: số ms mất tiêu điểm, Lo: hộp kịp hiện ra trước khi trong suốt
  public static void Canh(IntPtr gem) { IntPtr cu = GetForegroundWindow(); chay = true; Mat = 0; Lan = 0; Hop = IntPtr.Zero;
    th = new Thread(() => { Stopwatch s = null; uint me = GetCurrentThreadId(); while (chay) {
      EnumWindows((h, l) => { if (h != Hop && GetWindow(h, 4) == gem) { var c = new StringBuilder(32); GetClassName(h, c, 32); if (c.ToString() == "#32770") { if (IsWindowVisible(h)) Lo++; SetWindowLong(h, -20, GetWindowLong(h, -20) | 0x8080020); SetLayeredWindowAttributes(h, 0, 0, 2); Hop = h; } } return true; }, IntPtr.Zero);
      IntPtr f = GetForegroundWindow(); if (f != IntPtr.Zero && f != cu && (f == gem || GetWindow(f, 4) == gem)) { if (s == null) { s = Stopwatch.StartNew(); Lan++; } uint t = GetWindowThreadProcessId(f, IntPtr.Zero); AttachThreadInput(me, t, true); SetForegroundWindow(cu); AttachThreadInput(me, t, false); if (s.ElapsedMilliseconds > 40) { Tra(gem); Thread.Sleep(15); } }
      else { if (s != null) { Mat += s.ElapsedMilliseconds; s = null; } if (f != IntPtr.Zero) cu = f; } Thread.Sleep(1); } }); th.IsBackground = true; th.Start(); }
  public static void Thoi() { if (th != null) { chay = false; th.Join(); th = null; } }
  public static bool Chon(string f) { IntPtr c = FindWindowEx(Hop, IntPtr.Zero, "ComboBoxEx32", null), d = FindWindowEx(c, IntPtr.Zero, "ComboBox", null), e = FindWindowEx(d, IntPtr.Zero, "Edit", null); if (e == IntPtr.Zero) return false; SendMessage(e, 0xC, IntPtr.Zero, f); Thread.Sleep(300); PostMessage(Hop, 0x111, (IntPtr)1, IntPtr.Zero); return true; }
  public static void Huy() { if (Hop != IntPtr.Zero) PostMessage(Hop, 0x111, (IntPtr)2, IntPtr.Zero); }
}
'@
$A = [Windows.Automation.AutomationElement]; $T = [Windows.Automation.TreeScope]; $L = [Windows.Automation.ControlType]
function Get-Cua { $ds = @($A::RootElement.FindAll($T::Children, (New-Object Windows.Automation.PropertyCondition($A::ClassNameProperty, 'Chrome_WidgetWin_1'))) | Where-Object { $_.Current.Name -match 'Gemini' -and (Get-Process -Id $_.Current.ProcessId).ProcessName -eq 'chrome' }); if ($ds.Count -ne 1) { throw "Cần đúng một cửa sổ Chrome đang ở tab Gemini, thấy $($ds.Count)" }; $ds[0] }
function Get-Trang { for ($i = 0; $i -lt 10; $i++) { $d = $cua.FindFirst($T::Descendants, (New-Object Windows.Automation.PropertyCondition($A::ControlTypeProperty, $L::Document))); if ($d -and $d.Current.Name) { return $d }; Start-Sleep 1 }; throw 'Không đọc được trang' }
function Get-Nut([string]$mau, $loai = $L::Button) { @((Get-Trang).FindAll($T::Descendants, (New-Object Windows.Automation.PropertyCondition($A::ControlTypeProperty, $loai))) | Where-Object { $_.Current.Name -match $mau }) }
function Invoke-Nut($e) { $p = $null; if ($e.TryGetCurrentPattern([Windows.Automation.InvokePattern]::Pattern, [ref]$p)) { $p.Invoke() } elseif ($e.TryGetCurrentPattern([Windows.Automation.ExpandCollapsePattern]::Pattern, [ref]$p)) { $p.Expand() } else { throw "Không bấm được: $($e.Current.Name)" } }
function Wait-Nghi { for ($i = 0; $i -lt 300 -and [G]::Nghi() -lt 1500; $i++) { Start-Sleep -Milliseconds 200 }; if ($i -ge 300) { throw 'Người dùng đang bận tay suốt một phút: để lúc khác' } }
$Cho_cu = "$env:TEMP\gemini_cho_cu.txt"; $o_goc = $false
function Enter-Goc {
  $b = [Windows.Forms.Screen]::PrimaryScreen.Bounds; $p = New-Object G+WP; $p.length = 44; [void][G]::GetWindowPlacement($h, [ref]$p)
  if ([G]::GetForegroundWindow() -eq $h) { if ($p.t -ne $b.Bottom - 3 -and -not [G]::IsIconic($h)) { throw 'Người dùng đang mở cửa sổ Gemini: dừng' }; [G]::Tra($h); Start-Sleep -Milliseconds 300 }
  if ($p.t -ne $b.Bottom - 3) { "$($p.flags),$($p.l),$($p.t),$($p.r),$($p.b)" | Set-Content $Cho_cu } # lần trước bị ngắt giữa chừng thì giữ chỗ cũ đã ghi
  $p.flags = 0; $p.showCmd = 4; $p.l = $b.Left - 1297; $p.r = $b.Left + 3; $p.t = $b.Bottom - 3; $p.b = $b.Bottom + 897; [void][G]::SetWindowPlacement($h, [ref]$p); [void][G]::SetWindowPos($h, [IntPtr](-1), $p.l, $p.t, 1300, 900, 0x10); $script:o_goc = $true; Start-Sleep 1
}
function Exit-Goc([int]$kieu = 7) { if (-not $script:o_goc) { return }; $script:o_goc = $false; $x = (Get-Content $Cho_cu).Split(','); $p = New-Object G+WP; $p.length = 44; $p.flags = [int]$x[0]; $p.showCmd = $kieu; $p.l = [int]$x[1]; $p.t = [int]$x[2]; $p.r = [int]$x[3]; $p.b = [int]$x[4]; [void][G]::SetWindowPos($h, [IntPtr](-2), 0, 0, 0, 0, 0x13); [void][G]::SetWindowPlacement($h, [ref]$p); Start-Sleep -Milliseconds 200; if ([G]::GetForegroundWindow() -eq $h) { [G]::Tra($h) } }
function Set-Chu([string]$cau) { $o = Get-Nut 'câu lệnh cho Gemini' $L::Edit; if ($o.Count -ne 1) { throw 'Không thấy ô nhập' }; Wait-Nghi; $o[0].GetCurrentPattern([Windows.Automation.ValuePattern]::Pattern).SetValue($cau); Start-Sleep 1 }
function Add-Tep([string[]]$ds) {
  # thỉnh thoảng Chrome bỏ qua cú bấm (không coi là thao tác của người dùng): bấm lại
  for ($k = 0; $k -lt 4 -and [G]::Hop -eq [IntPtr]::Zero; $k++) {
    $m = Get-Nut '^Tải tệp lên' $L::MenuItem; if (-not $m.Count) { Invoke-Nut (Get-Nut '^Nội dung tải lên')[0]; Start-Sleep 1; $m = Get-Nut '^Tải tệp lên' $L::MenuItem }; if ($m.Count -ne 1) { continue }
    Wait-Nghi; Invoke-Nut $m[0]; for ($i = 0; $i -lt 16 -and [G]::Hop -eq [IntPtr]::Zero; $i++) { Start-Sleep -Milliseconds 500 }
  }
  $chuoi = ($ds | ForEach-Object { '"' + $_ + '"' }) -join ' '; for ($i = 0; $i -lt 30; $i++) { Start-Sleep -Milliseconds 500; if ([G]::Hop -ne [IntPtr]::Zero) { if (-not [G]::IsWindow([G]::Hop)) { break }; if ([G]::IsWindowVisible([G]::Hop)) { [void][G]::Chon($chuoi); Start-Sleep 1 } } }; if ($i -ge 30) { throw "Hộp chọn tệp không mở ($([G]::Hop))" }
  for ($i = 0; $i -lt 30; $i++) { Start-Sleep 1; if ((Get-Nut '^(Xoá|Xóa) tệp').Count -ge $ds.Count) { Start-Sleep 3; return } }; throw 'Ảnh không lên được'
}
function Close-Menu { foreach ($e in (Get-Nut '^Lựa chọn khác')) { $p = $null; if ($e.TryGetCurrentPattern([Windows.Automation.ExpandCollapsePattern]::Pattern, [ref]$p) -and $p.Current.ExpandCollapseState -eq 'Expanded') { $p.Collapse(); Start-Sleep 1 } }; if ((Get-Nut '^Tải xuống$' $L::MenuItem).Count) { throw 'Menu cũ không đóng được' } }
$So = 'moc_game/gemini/da_tao.txt' # mã các cuộc trò chuyện công cụ này đã mở mà chưa xóa
function Get-Link($e) { $p = $null; if ($e.TryGetCurrentPattern([Windows.Automation.ValuePattern]::Pattern, [ref]$p)) { $p.Current.Value } }
function Get-Ma { if ((Get-Link (Get-Trang)) -match '/app/([0-9a-f]{12,})') { $Matches[1] } }
$cua = Get-Cua; $h = [IntPtr]$cua.Current.NativeWindowHandle; 
try {
if ($Viec -eq 'xem') { $cua.Current.Name; Get-Nut '.' | ForEach-Object { $_.Current.Name }; 'LIÊN KẾT:'; Get-Nut '.' $L::Hyperlink | ForEach-Object { $_.Current.Name + ' ' + $(if ((Get-Link $_) -match '/app/([0-9a-f]{12,})') { $Matches[1] }) }; return }
if ($Viec -eq 'chu') { Get-Nut '.' $L::Text | Select-Object -Last 45 | ForEach-Object { $_.Current.Name }; return } # chữ cuối trang: đọc khi Gemini không vẽ
if ($Viec -eq 'gui') {
  $chu = [IO.File]::ReadAllText((Resolve-Path $Loi), [Text.Encoding]::UTF8).Trim().Replace("`r", ''); Enter-Goc; [G]::Canh($h); $ma_cu = Get-Ma # sau khi xóa, địa chỉ trang có thể còn mã cũ một lúc
  if ($Moi -and (Get-Nut '^Lựa chọn khác$|^Sao chép câu lệnh$').Count) {
    $m = Get-Nut '^Cuộc trò chuyện mới' $L::Hyperlink; if (-not $m.Count) { throw 'Không thấy nút cuộc trò chuyện mới' }; Wait-Nghi; Invoke-Nut $m[0]
    for ($i = 0; $i -lt 15; $i++) { Start-Sleep 1; $con = (Get-Nut '^Lựa chọn khác$|^Sao chép câu lệnh$').Count; if (-not $con) { break } }; if ($con) { throw 'Chưa sang được cuộc trò chuyện mới' }; Start-Sleep 1
  }
  'Số ảnh trước khi gửi: ' + (Get-Nut '^Lựa chọn khác$').Count
  if ($Anh.Count) { Add-Tep @($Anh | ForEach-Object { (Resolve-Path $_).Path }) }; Set-Chu $chu
  for ($i = 0; $i -lt 20; $i++) { $g = @(Get-Nut '^Gửi' | Where-Object { $_.Current.IsEnabled }); if ($g.Count) { break }; Start-Sleep 1 }
  if (-not $g.Count) { throw 'Không thấy nút Gửi' }; if ($Thunghiem) { 'THỬ: không gửi'; Get-Nut '^(Xoá|Xóa) tệp' | ForEach-Object { $_.Current.Name }; return }
  'Trước khi gửi: ' + ((Get-Nut '\.png|tệp|Xoá|Xóa' | ForEach-Object { $_.Current.Name }) -join ' ; '); Invoke-Nut $g[0]; $gui_xong = $true; 'ĐÃ GỬI'
  if ($Moi) { $x = $null; for ($i = 0; $i -lt 40; $i++) { $x = Get-Ma; if ($x -and $x -ne $ma_cu) { break }; $x = $null; Start-Sleep 1 }; if (-not $x) { $chu.Split("`n")[0] | Set-Content "$So.cho" -Encoding UTF8; 'CHƯA BIẾT MÃ: ghi lại lúc tải ảnh' }; if ($x -and @(Get-Content $So -ErrorAction SilentlyContinue) -notcontains $x) { Add-Content $So $x }; "Mã: $x" }
}
if ($Viec -eq 'lay') {
  $tai = (New-Object -ComObject Shell.Application).NameSpace('shell:Downloads').Self.Path; $het = (Get-Date).AddSeconds($Cho); $chu = 0
  Enter-Goc; [G]::Canh($h)
  do { Start-Sleep 4; if ($o_goc -and [G]::IsIconic($h)) { Enter-Goc }; $n = Get-Nut '^Lựa chọn khác$'; $dang = (Get-Nut '^(Ngừng|Dừng)').Count; if (-not $dang -and $n.Count -lt $Thu -and (Get-Nut '^Câu trả lời tốt$').Count -ge $Thu) { $chu++ } else { $chu = 0 } } until (($n.Count -ge $Thu -and -not $dang) -or $chu -ge 3 -or (Get-Date) -gt $het)
  if ($n.Count -lt $Thu) { if ($chu -ge 3) { 'GEMINI CHỈ TRẢ CHỮ'; exit 2 }; 'CHƯA CÓ ẢNH. Các nút đang có:'; Get-Nut '.' | Select-Object -Last 15 | ForEach-Object { $_.Current.Name }; exit 1 }
  # Chrome chặn lượt tải thứ hai trở đi nếu không có thao tác thật của người dùng: nạp lại trang thì được tải tiếp
  $x = @($cua.FindAll($T::Descendants, (New-Object Windows.Automation.PropertyCondition($A::NameProperty, 'Reload')))) + @($cua.FindAll($T::Descendants, (New-Object Windows.Automation.PropertyCondition($A::NameProperty, 'Tải lại')))); if ($x.Count -ne 1) { throw 'Không thấy nút nạp lại trang' }; Invoke-Nut $x[0]
  for ($i = 0; $i -lt 40; $i++) { Start-Sleep 1; if ($i -gt 2 -and (Get-Nut '^Lựa chọn khác$').Count -ge $Thu) { break } }; if ($i -ge 40) { throw 'Nạp lại trang mà không thấy ảnh' }; Start-Sleep 2
  if (Test-Path "$So.cho") { $dau = (Get-Content "$So.cho" -Encoding UTF8 -TotalCount 1).Trim(); $x = Get-Ma; if ($x -and @(Get-Nut '.' $L::Text | Where-Object { $_.Current.Name.Trim() -eq $dau }).Count) { Add-Content $So $x; Remove-Item "$So.cho"; "Mã: $x" } } # chỉ ghi khi đúng là cuộc có câu lệnh công cụ đã gửi
  # menu của ảnh trước còn mở thì bấm nhầm ảnh cũ: đóng hết rồi mới mở menu của ảnh cuối
  Close-Menu; Invoke-Nut (Get-Nut '^Lựa chọn khác$')[-1]; Start-Sleep 2; $m = Get-Nut '^Tải xuống$' $L::MenuItem; if ($m.Count -ne 1) { throw "Cần đúng một mục Tải xuống, thấy $($m.Count)" }
  $luc = Get-Date; Invoke-Nut $m[-1]
  for ($i = 0; $i -lt 40; $i++) { Start-Sleep 1; $f = Get-ChildItem $tai -File | Where-Object { $_.LastWriteTime -gt $luc.AddSeconds(-1) -and $_.Extension -match 'png|jpe?g|webp' } | Sort-Object LastWriteTime | Select-Object -Last 1; if ($f) { break } }
  if (-not $f) { throw 'Đã bấm tải nhưng không thấy tệp mới' }; Start-Sleep 1; Copy-Item $f.FullName $Ra; Close-Menu; "ĐÃ LẤY $($f.Name) -> $Ra"
}
if ($Viec -eq 'xoa') {
  if (-not $Ma) { $Ma = Get-Ma }; if (-not $Ma -or @(Get-Content $So) -notcontains $Ma) { throw "Cuộc '$Ma' không phải do công cụ này tạo: không xóa" }; Enter-Goc; [G]::Canh($h)
  $dong = @(Get-Nut '.' $L::Hyperlink | Where-Object { (Get-Link $_) -match "/app/$Ma" }); if ($dong.Count -ne 1) { throw "Không thấy cuộc $Ma ở thanh bên" }
  # nút ba chấm cùng hàng với đúng liên kết đó: hai cuộc có thể trùng tên
  $ten = $dong[0].Current.Name; $r = $dong[0].Current.BoundingRectangle; $giua = $r.Top + $r.Height / 2
  $n = @(Get-Nut '^Lựa chọn khác cho ' | Where-Object { $b = $_.Current.BoundingRectangle; $_.Current.Name -eq "Lựa chọn khác cho $ten" -and $b.Top -le $giua -and $b.Bottom -ge $giua }); if ($n.Count -ne 1) { throw "Không thấy nút của '$ten'" }
  Wait-Nghi; Invoke-Nut $n[0]; Start-Sleep 1; $m = @(Get-Nut '^(Xoá|Xóa)' $L::MenuItem)
  if ($Xem) { Get-Nut '.' $L::MenuItem | ForEach-Object { $_.Current.Name }; Close-Menu; return }
  if ($m.Count -ne 1) { throw "Cần đúng một mục Xóa, thấy $($m.Count)" }; Invoke-Nut $m[0]; Start-Sleep 1
  $x = @(Get-Nut '^(Xoá|Xóa)$'); if ($x.Count -ne 1) { throw "Cần đúng một nút xác nhận, thấy $($x.Count)" }; Invoke-Nut $x[0]
  for ($i = 0; $i -lt 10; $i++) { Start-Sleep 1; $con = @(Get-Nut '.' $L::Hyperlink | Where-Object { (Get-Link $_) -match "/app/$Ma" }).Count; if (-not $con) { break } }; if ($con) { throw "Đã bấm xóa nhưng '$ten' vẫn còn" }
  Set-Content $So @(Get-Content $So | Where-Object { $_ -ne $Ma }); "ĐÃ XÓA $ten"
}
} finally { if ($Viec -eq 'gui' -and $o_goc -and -not $gui_xong) { for ($i = 0; $i -lt 5; $i++) { $g = Get-Nut '^(Xoá|Xóa) tệp'; if (-not $g.Count) { break }; Invoke-Nut $g[0]; Start-Sleep 1 } }; if ([G]::Hop -ne [IntPtr]::Zero -and $Viec -eq 'gui') { [G]::Huy() }; if ($o_goc) { "Mất tiêu điểm $([G]::Lan) lần, $([G]::Mat) ms; hộp tệp lộ $([G]::Lo) lần" }; [G]::Thoi(); Exit-Goc }
