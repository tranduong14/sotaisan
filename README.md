# Sổ tài sản — quản lý tài chính cá nhân

Theo dõi: **Crypto**, **Chứng khoán** (kèm tiền sẵn), **Ngân hàng** (số tiền đang có, gồm tiền mặt), **Tiền nợ** (người khác nợ bạn), **Cho vay**, **Tiết kiệm cho con**, và (nếu có) **Bạn đang nợ**. Tính Tổng tài sản thực và Dòng tiền đang chủ động (crypto + chứng khoán + ngân hàng) như tab Tổng kết của sheet, ghi nhật ký giao dịch mua/bán, chốt sổ mỗi ngày.

- Crypto: giá trực tiếp qua WebSocket Binance (cập nhật theo giây), dự phòng CoinGecko. Quy đổi VND theo giá USDT/VND.
- Chứng khoán VN: giá khớp gần nhất từ VPS, dự phòng VNDirect; tự làm mới mỗi 15 giây (chỉnh trong Cài đặt).
- Coin/mã không có giá: nhập "giá nhập tay" trong khoản đó.
- Lịch sử: mỗi ngày một bản chốt (khi mở app + cron 15:15 giờ VN), biểu đồ tài sản ròng, tăng giảm theo tháng, nhật ký thêm/sửa/xoá.

## Cấu trúc

```
public/index.html     giao diện (một trang, không cần build)
api/config.js         trả SUPABASE_URL + anon key cho trình duyệt
api/prices.js         lấy giá crypto, chứng khoán, tỷ giá
api/snapshot.js       cron chốt sổ hằng ngày
lib/prices.js         nguồn giá + công thức tính giá trị
supabase/schema.sql   bảng + bảo mật RLS
supabase/goals.sql    bảng mục tiêu năm
vercel.json           lịch cron, region Singapore
```

## Triển khai (khoảng 10 phút)

### 1. Supabase
1. Tạo project tại https://supabase.com (chọn region Singapore).
2. Vào **SQL Editor** → dán toàn bộ `supabase/schema.sql` → Run, rồi chạy tiếp `supabase/cashflows.sql` (sổ thu chi) và `supabase/goals.sql` (mục tiêu năm).
3. Vào **Project Settings → API**, chép: `Project URL`, `anon public key`, `service_role key`.
4. (Tuỳ chọn) **Authentication → Providers → Email**: tắt "Confirm email" nếu chỉ mình bạn dùng, để đăng ký xong vào được ngay.

### 2. Vercel
1. Đẩy thư mục này lên một repo GitHub (private).
2. Vào https://vercel.com/new → Import repo → Framework: **Other** → không cần build command.
3. Thêm Environment Variables (xem `.env.example`):
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (chỉ dùng phía máy chủ cho cron)
   - `CRON_SECRET` (chuỗi ngẫu nhiên)
4. Deploy. Mở link Vercel → đăng nhập bằng email chủ sở hữu. Lần đăng nhập đầu tiên tự tạo tài khoản; mọi email khác bị database từ chối (xem cuối schema.sql).

### Chạy thử trên máy
```
npm i -g vercel
npm install
vercel dev
```

## Chuyển dữ liệu từ Google Sheet
File `data/tai-chinh-2026.json` đã chứa toàn bộ sheet "Tài chính 2026": danh mục crypto/CK, tiền sẵn, 5 tài khoản ngân hàng, 6 người nợ, khoản cho vay anh Trực, quỹ tiết kiệm cho con, 10 giao dịch và 59 lần chốt sổ từ 26/01/2026.
Sau khi đăng nhập lần đầu: **Cài đặt → Nhập → chọn file này → Nhập**. Chỉ nhập một lần (nhập lại sẽ tạo bản trùng).
File này KHÔNG nằm trong `public/` nên không bị lộ ra web. Đừng commit nó lên repo công khai.

Muốn tự viết JSON cho dữ liệu khác thì dùng dạng:
```json
[
  {"type":"crypto","symbol":"BTC","quantity":0.15,"avg_cost":62000},
  {"type":"stock","symbol":"FPT","quantity":500,"avg_cost":118000},
  {"type":"bank","name":"Vietcombank","amount":85000000},
  {"type":"receivable","name":"Long","status":"Chưa trả","amount":22500000},
  {"type":"loan","name":"Anh Trực","status":"Đang vay","amount":300000000}
]
```

## Ghi chú
- Nguồn giá chứng khoán (VPS, VNDirect) là API công khai không chính thức, có thể đổi định dạng; nếu một mã không lấy được giá, app dùng giá vốn hoặc giá nhập tay và ghi "chưa có giá".
- Sheet dùng tỷ giá cố định 26.000; app mặc định lấy giá USDT/VND thị trường. Muốn giống sheet thì vào Cài đặt đặt tỷ giá 26000.
- Gói Vercel Hobby cho phép cron 1 lần/ngày — đủ cho chốt sổ hằng ngày. Khi bạn mở app, sổ hôm nay cũng được cập nhật mỗi 10 phút.
- Anon key là khoá công khai; dữ liệu được bảo vệ bằng Row Level Security (mỗi tài khoản chỉ đọc/ghi dữ liệu của mình). Không bao giờ đưa `service_role key` vào `public/`.

## Graphify (sơ đồ code cho AI)

Repo có sẵn sơ đồ code ở `graphify-out/` (mở `graphify-out/graph.html` để xem trực quan, `GRAPH_REPORT.md` để đọc tóm tắt). Code app nằm ở `public/app.js`.

Cài trên máy (một lần):

```bash
uv tool install "graphifyy[sql,mcp]"   # hoặc: pipx install "graphifyy[sql,mcp]"
cd sotaisan
graphify claude install                # Claude Code đọc sơ đồ trước khi tìm code
graphify hook install                  # tự cập nhật sơ đồ sau mỗi commit
```

Cập nhật tay sau khi sửa code: `graphify update .` (không tốn API).
