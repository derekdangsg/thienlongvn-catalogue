# thienlongvn-catalogue

Sơ đồ tra cứu sản phẩm **Catalogue 2026** (FlexOffice / Thiên Long), tổ chức theo cấp **BU › CATE › SUB-CATE › Thương hiệu › Mã sản phẩm**. Sales dùng để tìm nhanh một mã: mã đó nằm ở nhóm nào, trang mấy trong catalogue, hình sản phẩm ra sao.

Trang web chỉ là một file HTML. Không cần máy chủ, không cần cài đặt, mở được trên cả máy tính và điện thoại.

---

## Tính năng

- **Phân cấp 5 tầng:** BU → CATE → SUB-CATE → Thương hiệu → Mã. Mỗi cấp có nhãn màu riêng để dễ nhận biết.
- **Xem theo hai chiều:**
  - **Chiều dọc:** trong mỗi cột, đi từ BU xuống tới từng mã.
  - **Chiều ngang:** 5 BU cùng cấp đặt cạnh nhau. Trên điện thoại, các BU xếp dọc.
- **Thu gọn / mở rộng:** nút "Thu gọn tất cả", "Mở tất cả" và một nút riêng cho từng BU.
- **Tìm mã:** gõ một phần mã (ví dụ `GEL04`, `ACM-C010`, `E-027`) là thấy ngay đường dẫn đầy đủ. Bấm vào kết quả thì trang tự cuộn tới mã đó.
- **Xem ảnh sản phẩm:** rê chuột (máy tính) hoặc chạm (điện thoại) vào mã để xem ảnh.
  - Viền liền: ảnh cắt riêng sản phẩm.
  - Viền đứt: ảnh cả trang catalogue chứa mã đó.
- **Sắp xếp:** CATE và SUB-CATE theo bảng chữ cái; mã theo số trang catalogue.

## Số liệu

| Hạng mục | Số lượng |
| --- | --- |
| Mã sản phẩm | 465 |
| BU | 5 |
| CATE | 47 |
| Mã có ảnh cắt riêng | 140 |
| Mã dùng ảnh cả trang | 325 |

5 BU gồm:

| BU | Tên tiếng Việt |
| --- | --- |
| WRITINGS | Bút viết |
| OFFICE SUPPLIES | Văn phòng phẩm |
| COLORING | Dụng cụ tô màu / vẽ |
| SCHOOL SUPPLIES | Học sinh |
| PROMOTIONAL PRODUCTS | Sản phẩm khuyến mại |

## Cấu trúc repo

```
CATALOGUE-WEB/
├── index.html                  # Trang chủ: toàn bộ catalogue (chỉ là khung, nội dung do JS render)
├── css/
│   ├── base.css                # Biến màu, reset
│   ├── layout.css              # Header, footer, toolbar, kết quả tìm kiếm, thông báo
│   ├── board.css               # Sơ đồ BU › CATE › SUB › BRAND › Mã
│   ├── preview.css             # Khung xem ảnh
│   └── responsive.css          # Điện thoại (nạp sau cùng)
├── js/
│   ├── core/utils.js           # Hàm dùng chung ($, escapeHtml, groupBy, url…)
│   ├── data/
│   │   ├── catalogue.js        # 465 mã – mỗi dòng 1 mã
│   │   ├── business-units.js   # 5 BU: tên, màu, ẩn/hiện
│   │   └── markets.js          # Khu vực & quốc gia
│   ├── components/             # site-header.js, site-footer.js (dùng lại ở mọi trang)
│   ├── features/               # board, collapse, preview, search, market-list, catalogue-view
│   └── pages/                  # home.js (index), market.js (trang quốc gia)
├── market/
│   └── asean/
│       ├── myanmar.html        # Trang quốc gia (khung mỏng, dùng chung CSS/JS)
│       └── myanmar.md          # Danh sách mã bán chạy – sửa file này
├── image/
│   ├── products/<mã>.webp      # Ảnh cắt theo mã
│   └── pages/page-<trang>.webp # Ảnh cả trang catalogue
├── pdf/                        # Catalogue gốc
└── _archive/index.legacy.html  # Bản 1 file cũ (ảnh nhúng base64), giữ để đối chiếu
```

Ảnh chỉ tải khi người dùng rê/chạm vào mã, nên trang mở nhanh hơn nhiều so với bản 1 file 6,6 MB.

## Thị trường (sản phẩm bán chạy theo nước)

- **Sửa danh sách:** mở `market/<khu-vực>/<nước>.md`, mỗi dòng `- MÃ` là một mã; ghi chú đặt sau `|`.
  Mã không có trong catalogue sẽ được liệt kê cảnh báo trên trang.
- **Thêm nước:** khai báo trong `js/data/markets.js`, copy một file `.html` có sẵn và đổi `data-market`, tạo file `.md` cùng tên.
- **Thêm ảnh:** đặt ảnh vào `image/products/` và sửa trường `img` của mã trong `js/data/catalogue.js`.

## Cách dùng

**Mở trên máy:** mở `index.html` bằng Chrome, Edge hoặc Safari (chạy được trực tiếp file://).
Trang quốc gia cần đọc file `.md` nên phải mở qua web server: GitHub/Cloudflare Pages, hoặc extension **Live Server** trong VS Code.

**Mở qua link:** xem phần Triển khai bên dưới.

## Triển khai

### GitHub Pages

1. Đưa `index.html` lên nhánh `main` của repo.
2. Vào **Settings → Pages**.
3. Ở mục **Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
4. Sau 1–2 phút, trang có ở `https://<tên-tài-khoản>.github.io/thienlongvn-catalogue/`.

Lưu ý: repo phải để **Public** mới dùng được GitHub Pages ở gói miễn phí. Khi đó ai cũng xem được nội dung.

### Cloudflare Pages

1. Vào **Workers & Pages → Create → Pages**.
2. Kết nối repo này, hoặc chọn tải file lên trực tiếp (upload).
3. Không cần lệnh build. Thư mục xuất bản để trống (thư mục gốc).
4. Trang có ở `https://<tên-dự-án>.pages.dev`. Có thể gắn tên miền riêng.

## Cập nhật catalogue

1. Sửa dữ liệu trong `js/data/catalogue.js` (thứ tự dòng = thứ tự hiển thị) và ảnh trong `image/`.
2. Commit và push lên `main`.
3. GitHub Pages hoặc Cloudflare Pages tự cập nhật sau vài phút.

## Nguồn dữ liệu và giới hạn

- **Nguồn:** mục lục (CONTENTS) trang 10–12 của file `CATALOGUE 2026 (Single page)`. Số trang hiển thị cạnh mã là số trang in; trang PDF = trang in − 3.
- **Thương hiệu:** suy ra từ tiền tố mã. Ví dụ `FO-` là FlexOffice, `ACM-` là Colokit. 42 mã chưa xác định được thương hiệu.
- **Ảnh:** được cắt tự động bằng OCR. Mã in kiểu chữ trắng viền màu (nhóm Coloring, School Supplies, bảng băng keo) không cắt riêng được, nên hiện ảnh cả trang.
- **Mã sản phẩm:** đọc từ ảnh mục lục, có thể lẫn ký tự giống nhau (O/0, I/1). Nên đối chiếu với catalogue gốc trước khi dùng cho báo giá hoặc đặt hàng.

## Quyền sử dụng

Nội dung và hình ảnh thuộc catalogue 2026 của FlexOffice / Thiên Long. Repo dùng cho mục đích tra cứu nội bộ. Kiểm tra với bộ phận phụ trách trước khi để repo ở chế độ công khai.
