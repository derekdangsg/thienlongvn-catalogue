# STRUCTURE – Cấu trúc thư mục & cách thay đổi

Tài liệu này mô tả **từng thư mục/file làm gì** và **muốn thêm/bớt/sửa cái gì thì sửa ở đâu**.
Quy tắc chung của dự án xem thêm tại [prompt/_rule.md](prompt/_rule.md).

---

## 1. Cây thư mục

```
CATALOGUE-WEB/
├── index.html                    # Trang chủ – toàn bộ catalogue
├── _structured.md                # (file này) cấu trúc & hướng dẫn thay đổi
├── README.md                     # Giới thiệu, cách dùng, triển khai
│
├── css/                          # Toàn bộ giao diện
│   ├── base.css                  # Biến màu (:root), reset, [hidden], reduced-motion
│   ├── layout.css                # Header, nav, toolbar, nút, ô tìm, kết quả tìm, notice, footer
│   ├── board.css                 # Board: rail, nhãn cấp, cột BU, CATE, SUB, BRAND, chip mã
│   ├── preview.css               # Khung xem ảnh #pv
│   └── responsive.css            # Điện thoại ≤ 760px – LUÔN nạp cuối cùng
│
├── js/
│   ├── core/
│   │   └── utils.js              # $, $$, escapeHtml, normalizeCode, groupBy, url, productPath
│   ├── data/                     # CHỈ chứa dữ liệu/cấu hình – sửa nội dung ở đây
│   │   ├── catalogue.js          # 465 mã sản phẩm (TL.CATALOGUE)
│   │   ├── business-units.js     # 5 BU: tên, tên Việt, màu, ẩn/hiện (TL.BUSINESS_UNITS)
│   │   └── markets.js            # Khu vực & quốc gia (TL.MARKETS)
│   ├── components/               # Thành phần dùng lại ở mọi trang
│   │   ├── site-header.js        # Nav (dropdown thị trường + nút tải PDF) + H1 + dòng thống kê
│   │   └── site-footer.js        # Danh sách thị trường + ghi chú nguồn
│   ├── features/                 # Từng tính năng, độc lập nhau
│   │   ├── board.js              # Vẽ board từ dữ liệu (chỉ render, không xử lý sự kiện)
│   │   ├── collapse.js           # Thu gọn / mở tất cả / mở theo BU
│   │   ├── preview.js            # Xem ảnh khi rê chuột / chạm
│   │   ├── search.js             # Tìm mã
│   │   ├── market-list.js        # Đọc & đối chiếu file .md của thị trường
│   │   └── catalogue-view.js     # Ghép toolbar + board + các tính năng thành 1 view
│   └── pages/                    # Điểm khởi chạy của từng loại trang
│       ├── home.js               # Dùng cho index.html
│       └── market.js             # Dùng cho mọi trang quốc gia
│
├── market/                       # Thị trường – mỗi thư mục con = 1 khu vực
│   └── asean/
│       ├── myanmar.html  + myanmar.md
│       ├── laos.html     + laos.md
│       └── cambodia.html + cambodia.md
│
├── image/
│   ├── products/<MÃ>.webp        # Ảnh cắt riêng theo mã (139 ảnh)
│   └── pages/page-<TRANG>.webp   # Ảnh cả trang catalogue, theo số trang in (76 ảnh)
│
├── pdf/                          # Catalogue gốc (PDF) – nút "Tải Catalogue (PDF)" trên header trỏ vào đây
├── prompt/                       # Yêu cầu & quy tắc dự án (action.md, _rule.md)
└── _archive/index.legacy.html    # Bản 1 file cũ (ảnh base64) – chỉ để đối chiếu, có thể xoá
```

---

## 2. Cách các phần ghép với nhau

```
HTML (khung rỗng)  ──►  js/data/*  ──►  js/components + js/features  ──►  js/pages/*.js (khởi chạy)
                                                     │
                                       css/* tạo giao diện cho các class được render
```

- Mỗi file HTML **chỉ là khung**: các thẻ rỗng `#site-header`, `#toolbar`, `#res`, `#board`, `#site-footer`
  (trang quốc gia có thêm `#notice`). Nội dung do JS render.
- Mọi JS gắn vào một namespace chung `window.TL` (script thường, không dùng ES module
  → `index.html` mở được trực tiếp bằng file://).
- `<body data-root="...">` cho JS biết đường dẫn về thư mục gốc:
  `""` ở `index.html`, `"../../"` ở `market/<khu-vực>/<nước>.html`. Link nav và ảnh dựa vào giá trị này.

### Thứ tự nạp script (bắt buộc giữ đúng)

| # | File | Lý do |
|---|------|-------|
| 1 | `js/core/utils.js` | Tạo `TL.utils`, mọi file sau đều dùng |
| 2 | `js/data/business-units.js`, `markets.js`, `catalogue.js` | Dữ liệu |
| 3 | `js/components/*.js` | Cần `TL.utils`, `TL.MARKETS` |
| 4 | `js/features/board.js`, `collapse.js`, `preview.js`, `search.js` | Tính năng lẻ |
| 5 | `js/features/catalogue-view.js` | Dùng 4 tính năng trên |
| 6 | `js/features/market-list.js` | Chỉ trang quốc gia |
| 7 | `js/pages/home.js` **hoặc** `js/pages/market.js` | Luôn nạp cuối |

### Thứ tự nạp CSS

`base.css` → `layout.css` → `board.css` → `preview.css` → `responsive.css` (cuối cùng để ghi đè cho điện thoại).

---

## 3. Muốn thay đổi gì → sửa ở đâu

### 3.1 Dữ liệu sản phẩm

| Muốn | Sửa ở đâu | Ghi chú |
|------|-----------|---------|
| Thêm 1 mã | `js/data/catalogue.js` – thêm 1 dòng | Chèn **đúng vị trí**: thứ tự dòng = thứ tự hiển thị |
| Bớt 1 mã | `js/data/catalogue.js` – xoá dòng | Nếu mã có trong file `.md` thị trường, trang đó sẽ cảnh báo "mã không có trong catalogue" |
| Sửa mã / trang / thương hiệu | `js/data/catalogue.js` | Số đếm, thống kê header tự cập nhật |
| Thêm/đổi tên CATE hoặc SUB-CATE | Trường `cate` / `sub` trong `catalogue.js` | Không có danh sách CATE riêng – board nhóm theo giá trị trường |
| Thêm thương hiệu mới | Trường `brand` trong `catalogue.js` | Tự xuất hiện ở board và dòng thống kê |

Một dòng trong `catalogue.js`:

```js
{ code: "FO-057", bu: "WRITINGS", cate: "Ballpoint pens", sub: "", brand: "FlexOffice",
  page: 58, pdfPage: 55, kind: "crop", img: "products/FO-057.webp" },
```

| Trường | Ý nghĩa |
|--------|---------|
| `code` | Mã sản phẩm – **không được trùng** |
| `bu` | Phải trùng **chính xác** `name` trong `business-units.js` |
| `cate` | Ngành hàng |
| `sub` | Ngành hàng con, `""` nếu không có |
| `brand` | Thương hiệu |
| `page` / `pdfPage` | Trang in / trang PDF (= page − 3) |
| `kind` | `"crop"` = ảnh cắt riêng (viền liền) · `"page"` = ảnh cả trang (viền đứt) |
| `img` | Đường dẫn ảnh, tính từ thư mục `image/` |

Quy tắc thứ tự: các dòng cùng BU đứng cạnh nhau; trong BU xếp CATE A–Z; trong CATE xếp SUB A–Z; mã xếp theo trang.

### 3.2 Ảnh

| Muốn | Làm gì |
|------|--------|
| Thêm ảnh cắt cho 1 mã | Đặt file vào `image/products/<MÃ>.webp`, sửa dòng của mã: `kind: "crop", img: "products/<MÃ>.webp"` |
| Đổi ảnh | Ghi đè file cùng tên – không cần sửa code |
| Dùng định dạng khác (.jpg/.png) | Được – chỉ cần `img` ghi đúng đuôi file |
| Mã chưa có ảnh | Để `img` trỏ tới ảnh trang, hoặc file chưa tồn tại → khung ảnh hiện "Chưa có ảnh cho mã này" |

Đặt tên: ký tự khác chữ/số/`-` đổi thành `-`. Ví dụ `FO-029/ECO` → `FO-029-ECO.webp`.

### 3.3 BU (nhóm ngành hàng)

Sửa trong `js/data/business-units.js`:

| Muốn | Làm gì |
|------|--------|
| Đổi màu BU | Sửa `color` |
| Đổi tên tiếng Việt | Sửa `nameVi` |
| Ẩn 1 BU (board, nút lọc, tìm kiếm) | Thêm `hidden: true` |
| Hiện lại BU đang ẩn (PROMOTIONAL PRODUCTS) | Xoá `hidden: true` |
| Đổi thứ tự cột | Đổi thứ tự phần tử trong mảng |
| Thêm BU mới | Thêm `{ key, name, nameVi, color }` – `key` không dấu, không trùng; `name` trùng trường `bu` trong `catalogue.js` |
| Đổi `name` của BU | Phải đổi **cả** trường `bu` của mọi mã thuộc BU đó trong `catalogue.js` |

Số cột board tự khớp số BU đang hiện (biến CSS `--cols`), không cần sửa CSS.

### 3.4 Thị trường (quốc gia / khu vực)

**Sửa danh sách bán chạy của 1 nước** → chỉ sửa `market/<khu-vực>/<nước>.md`:

```md
# Myanmar · Sản phẩm bán chạy        ← tiêu đề (tuỳ chọn, thành tiêu đề tab)

Đoạn văn thường → hiện thành ghi chú phía trên board.

## Writings                           ← tiêu đề phụ: chỉ để dễ đọc, web bỏ qua
- FO-GEL04 | Top 1                    ← 1 mã; sau "|" là ghi chú, hiện trong khung ảnh
- FO-057
1. ACM-C010                           ← danh sách đánh số cũng được

<!-- comment: web bỏ qua -->
```

- Mã không phân biệt hoa/thường, dấu gạch, khoảng trắng (`fo gel04` = `FO-GEL04`).
- Board luôn sắp theo thứ tự catalogue, không theo thứ tự trong file `.md`.

**Thêm 1 nước** (ví dụ Thái Lan vào ASEAN) – 3 bước:

1. `js/data/markets.js` → thêm `{ id: "thailand", name: "Thái Lan" }` vào `countries` của `asean`.
2. Copy `market/asean/myanmar.html` → `market/asean/thailand.html`, sửa:
   - `<title>Thái Lan · Sản phẩm bán chạy – Catalogue 2026</title>`
   - `<body data-root="../../" data-market="thailand">`
3. Tạo `market/asean/thailand.md`.

Dropdown "Thị trường" trên header (nhóm theo khu vực) và footer **tự** có link mới – không sửa gì thêm.

**Thêm 1 khu vực** (ví dụ South Asia):

1. `js/data/markets.js` → thêm `{ id: "south-asia", name: "South Asia", countries: [...] }`.
2. Tạo thư mục `market/south-asia/` (tên thư mục = `id`).
3. Thêm từng nước như trên (giữ `data-root="../../"` vì vẫn sâu 2 cấp).

**Bớt 1 nước / khu vực**: xoá khai báo trong `markets.js` và xoá file `.html` + `.md` tương ứng.

**Đổi tên hiển thị của nước**: chỉ sửa `name` trong `markets.js` (và `<title>` trong file `.html`).
**Đổi `id`**: phải đổi đồng thời `id` trong `markets.js`, tên file `.html`, tên file `.md`, và `data-market`.

### 3.5 Header / Footer

| Muốn | Sửa ở đâu |
|------|-----------|
| Thêm/bớt link trên thanh điều hướng | `js/components/site-header.js` → hàm `renderNav` |
| Dropdown thị trường (nội dung, chữ "Chọn thị trường") | `js/components/site-header.js` → `renderMarketMenu` / `renderRegion`; danh sách nước lấy từ `markets.js` |
| Đóng dropdown khi bấm ra ngoài / nhấn Esc | `js/components/site-header.js` → `bindMarketMenu` |
| Đổi file PDF tải về / tên file khi tải | `js/components/site-header.js` → `PDF_PATH`, `PDF_DOWNLOAD_NAME` (file đặt trong `pdf/`) |
| Giao diện dropdown, nút tải PDF | `css/layout.css` (mục "Dropdown thị trường", "Nút tải PDF"); điện thoại: `css/responsive.css` |
| Tiêu đề H1 trang chủ | `js/pages/home.js` → `title` |
| Tiêu đề H1 trang quốc gia | `js/pages/market.js` → `title` |
| Nội dung ghi chú nguồn ở footer | `js/components/site-footer.js` → hàm `render` |
| Giao diện header/footer | `css/layout.css` (mục Header / Footer) |

### 3.6 Giao diện

| Muốn | Sửa ở đâu |
|------|-----------|
| Màu chủ đạo (chữ, viền, CATE, SUB, BRAND) | Biến trong `:root` – `css/base.css` |
| Lề trái/phải toàn trang | Biến `--gutter` – `css/base.css` (điện thoại: `css/responsive.css`) |
| Nút, toolbar, ô tìm kiếm | `css/layout.css` |
| Cột BU, CATE, chip mã, màu tô sáng khi tìm | `css/board.css` |
| Khung xem ảnh | `css/preview.css` |
| Giao diện điện thoại | `css/responsive.css` (mốc 760px; nếu đổi mốc, đổi cả `MOBILE_QUERY` trong `js/features/collapse.js`) |
| Cột chú thích bên trái (BU → CATE → …) | `RAIL_HTML` trong `js/features/board.js` |

### 3.7 Hành vi / tính năng

| Muốn | Sửa ở đâu |
|------|-----------|
| Số kết quả tìm kiếm tối đa (50) | `MAX_RESULTS` – `js/features/search.js` |
| Cách so khớp mã khi tìm | `normalizeCode` – `js/core/utils.js` (ảnh hưởng cả đối chiếu file `.md`) |
| Placeholder ô tìm kiếm, nhãn nút toolbar | `renderToolbar` – `js/features/catalogue-view.js` |
| Dòng thống kê "465 mã · 47 CATE …" | `summaryHtml` – `js/features/catalogue-view.js` |
| Nội dung chú thích trong khung ảnh | `fill` – `js/features/preview.js` |
| Thời gian chờ trước khi mở ảnh sau khi chọn kết quả tìm | `LOCATE_PREVIEW_DELAY` – `js/features/catalogue-view.js` |
| Cú pháp file `.md` thị trường | `parse` – `js/features/market-list.js` |

### 3.8 Thêm một loại trang mới

1. Tạo file HTML khung (copy `index.html`), chỉnh `data-root` cho đúng độ sâu thư mục.
2. Tạo `js/pages/<tên-trang>.js`: gọi `TL.SiteHeader.render`, `TL.SiteFooter.render`,
   rồi `TL.CatalogueView.mount({ toolbar, results, board, items })` với danh sách mã cần hiển thị.
3. Nạp script theo đúng thứ tự ở mục 2, file trang mới đặt cuối.

---

## 4. Lưu ý quan trọng

- **Trang quốc gia phải mở qua web server** (GitHub Pages, Cloudflare Pages, hoặc VS Code Live Server).
  Mở trực tiếp file:// thì trình duyệt chặn đọc `.md` → trang hiện thông báo hướng dẫn.
  `index.html` thì mở trực tiếp được.
- `bu` trong `catalogue.js` phải trùng `name` trong `business-units.js`, nếu không mã đó **không hiện**.
- `code` không được trùng nhau (khung ảnh và tìm kiếm dùng mã làm khoá).
- Khi chèn nội dung từ dữ liệu vào HTML trong JS, luôn bọc qua `escapeHtml`.
- Không sửa `_archive/index.legacy.html` – chỉ để đối chiếu.
- Nút tải PDF dùng thuộc tính `download`: trên web server sẽ tải file về; mở bằng file:// một số trình duyệt
  sẽ mở PDF trong tab thay vì tải – bình thường, không phải lỗi.

---

## 5. Checklist nhanh

| Việc | File cần đụng |
|------|---------------|
| Cập nhật mã bán chạy 1 nước | `market/<khu-vực>/<nước>.md` |
| Thêm nước | `js/data/markets.js` + `<nước>.html` + `<nước>.md` |
| Thêm khu vực | `js/data/markets.js` + thư mục `market/<khu-vực>/` |
| Thêm/sửa/xoá mã sản phẩm | `js/data/catalogue.js` |
| Thêm/đổi ảnh | `image/products/` (+ trường `img` nếu tên mới) |
| Ẩn/hiện, đổi màu BU | `js/data/business-units.js` |
| Đổi link điều hướng / dropdown thị trường | `js/components/site-header.js` |
| Thay file PDF catalogue | Chép vào `pdf/` + sửa `PDF_PATH` trong `js/components/site-header.js` |
| Đổi chân trang | `js/components/site-footer.js` |
| Đổi màu sắc chung | `css/base.css` |
