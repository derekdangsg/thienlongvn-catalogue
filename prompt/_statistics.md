# VAI TRÒ
Bạn là front-end developer. Mở rộng site catalogue tĩnh trên GitHub Pages (HTML + CSS + JS thuần):
https://derekdangsg.github.io/thienlongvn-catalogue/index.html

## Bối cảnh site hiện có  (← DÁN VÀO ĐÂY: cấu trúc thư mục, màu, font, logo, các file market/*.md)
Giữ nguyên nhận diện & menu cũ, chỉ thêm trang thị trường.

# MỤC TIÊU
Người ngoài (nhà phân phối, đại lý, khách hàng) mở link là thấy:
thị trường này bán những gì, sản phẩm nào được ưa chuộng nhất, dải sản phẩm đa dạng ra sao.
Giọng điệu: giới thiệu – tự tin – gọn. KHÔNG hiển thị thông tin nội bộ.

## KHÔNG được hiển thị
Mã SAP, giá DAF/giá nhập, tồn kho, doanh số tuyệt đối (USD/unit), sản phẩm Stop / Release stock,
mọi cảnh báo hay lỗi dữ liệu.

# CẤU TRÚC
/index.html              ← chọn thị trường (card mỗi nước: cờ, số dòng sản phẩm, 3 sản phẩm nổi bật)
/market.html?c=<country> ← template dùng chung
/market/<country>.md     ← giới thiệu thị trường (render bằng marked.js)
/data/markets.json       ← [{id, name, flag, intro}]
/data/<country>.json     ← dữ liệu CÔNG KHAI đã lọc (schema bên dưới)
/js/ /css/ /img/products/<productCode>.jpg

# DỮ LIỆU CÔNG KHAI – /data/<country>.json
{
  "country":"cambodia", "updated":"2026-12",
  "products":[
    {"productCode":"FO-047","name":"Ball Point Pen","group":"BPEN",
     "colors":["Blue","Red","Black"],"packing":"40 pcs/box · 960 pcs/carton",
     "isNew":false,"rank":1,"badge":"bestseller"}
  ],
  "groupShare":{"BPEN":0.62,"BGEL":0.18,"PM":0.11,"HL":0.03,"...":0},
  "highlights":["Top 4 dòng bút bi được chọn nhiều nhất thị trường","..."]
}
- rank / badge / groupShare đã được tính sẵn từ dữ liệu nội bộ (quy tắc 80/20):
  nhóm sản phẩm tạo 80% doanh số → badge "bestseller"; mã New có bán → badge "new".
- Chỉ lưu tỷ lệ % và thứ hạng, không lưu số tuyệt đối.

# BỐ CỤC market.html
## 1. HERO – "Thế mạnh tại <Thị trường>"
- Ảnh/cờ, 1 đoạn giới thiệu từ .md.
- 3–4 điểm nhấn dạng con số đẹp: "50+ dòng sản phẩm", "8 ngành hàng", "120+ màu & mẫu", "x sản phẩm mới 2026".
- highlights[] hiển thị thành 3 câu ngắn.

## 2. PRODUCT
- Lưới card theo productCode: ảnh, tên, chip màu có sẵn, quy cách đóng gói.
- Highlight CSS cho nhóm TOP (theo badge):
  .is-bestseller → viền màu thương hiệu + ribbon "Best Seller" + đưa lên đầu danh sách;
  .is-new → ribbon "New 2026".
- Bộ lọc theo ngành hàng (tab), tìm kiếm, lọc "Best Seller" / "Mới".
- Nút [Xem chi tiết] → modal: ảnh lớn, màu, quy cách, nút [Liên hệ đặt hàng] (mailto/Zalo).

## 3. STATISTICS – "Sản phẩm được ưa chuộng"
- PARETO (trình bày thân thiện): bar ngang Top 10 sản phẩm theo % đóng góp, không trục số tuyệt đối,
  chú thích "Top 10 sản phẩm chiếm ~85% lựa chọn của khách hàng".
- DONUT: cơ cấu theo ngành hàng (groupShare).
- BAR: số lượng sản phẩm theo ngành hàng hoặc số màu theo dòng (thể hiện độ đa dạng).
- Mọi biểu đồ chỉ dùng % hoặc số đếm sản phẩm; tooltip không lộ số liệu nội bộ.

# CẬP NHẬT DỮ LIỆU (không CRUD, không backend)
- File Excel nội bộ KHÔNG đưa lên repo (GitHub Pages là công khai).
- Viết thêm 1 trang tool riêng /tools/build-data.html (không link từ menu):
  chọn file Weekly Report .xlsx → SheetJS đọc sheet "INVENTORY 2026" trên trình duyệt →
  bỏ dòng Stop/Release stock → gom theo productCode → tính Pareto → xuất <country>.json công khai
  để tôi commit. Dữ liệu chỉ xử lý trong trình duyệt, không gửi đi đâu.
  (Mapping cột: Product code = cột G, Code nhóm = cột B, Ink = cột O, NOTE = cột D,
   các cột "Selling-out in <Tháng> 2026 (Unit)" tìm theo tiêu đề dòng 2.)

# KỸ THUẬT
Chart.js + SheetJS + marked.js qua cdn.jsdelivr.net. Đường dẫn tương đối (subpath /thienlongvn-catalogue/).
Responsive, ảnh lazy-load, có print CSS để xuất PDF catalogue.

# ĐẦU RA
Code đầy đủ từng file + data/cambodia.json mẫu + README (thêm thị trường, cập nhật dữ liệu).