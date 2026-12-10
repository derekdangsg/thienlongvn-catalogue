/**
 * Cấu hình 5 BU. Thứ tự mảng = thứ tự cột trên board.
 *   name   : phải trùng giá trị `bu` trong catalogue.js
 *   hidden : true = tạm ẩn khỏi board, nút lọc và tìm kiếm
 */
window.TL = window.TL || {};

TL.BUSINESS_UNITS = [
  { key: "writings", name: "WRITINGS", nameVi: "Bút viết", color: "#1f8fd6" },
  { key: "office", name: "OFFICE SUPPLIES", nameVi: "Văn phòng phẩm", color: "#1e8c4b" },
  { key: "coloring", name: "COLORING", nameVi: "Dụng cụ tô màu/vẽ", color: "#e68a00" },
  { key: "school", name: "SCHOOL SUPPLIES", nameVi: "Học sinh", color: "#d9472b" },
  { key: "promo", name: "PROMOTIONAL PRODUCTS", nameVi: "Sản phẩm khuyến mại", color: "#7e57c2", hidden: true },
];
