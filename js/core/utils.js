/**
 * Tiện ích dùng chung. Mọi module gắn vào namespace window.TL
 * (script thường, không dùng ES module để trang vẫn mở được bằng file://).
 */
window.TL = window.TL || {};

(function (TL) {
  "use strict";

  const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /** Escape chuỗi trước khi chèn vào template HTML. */
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);

  /** Chuẩn hoá mã để so khớp: "FO-GEL04" ≡ "fo gel04" ≡ "FOGEL04". */
  const normalizeCode = (value) => String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

  /** Nhóm phần tử theo key, giữ nguyên thứ tự xuất hiện đầu tiên. */
  function groupBy(items, keyFn) {
    const groups = new Map();
    for (const item of items) {
      const key = keyFn(item);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return groups;
  }

  /** Đường dẫn tính từ thư mục gốc website (khai báo qua <body data-root="../../">). */
  const url = (path) => (document.body.dataset.root || "") + path;

  /** "WRITINGS › Gel pens › FlexOffice" */
  const productPath = (item) => [item.bu, item.cate, item.sub, item.brand].filter(Boolean).join(" › ");

  TL.utils = { $, $$, escapeHtml, normalizeCode, groupBy, url, productPath };
})(window.TL);
