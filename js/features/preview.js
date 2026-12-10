/**
 * Khung xem ảnh sản phẩm.
 *  - Máy tính: rê chuột vào mã → ảnh đi theo con trỏ; bấm → ghim lại.
 *  - Điện thoại: chạm vào mã → bottom-sheet (xem responsive.css).
 * Ảnh chỉ được tải khi người dùng xem tới, nên trang mở rất nhanh.
 */
(function (TL) {
  "use strict";

  const { escapeHtml: e, url, productPath } = TL.utils;

  const CODE_SELECTOR = ".code[data-code]";
  const CURSOR_OFFSET = 18;
  const VIEWPORT_MARGIN = 12;
  const KIND_LABEL = { crop: "ảnh cắt theo mã", page: "ảnh cả trang" };

  /**
   * @param {object} options
   * @param {Map<string, object>} options.itemsByCode
   * @param {Map<string, string>} [options.notes]  ghi chú theo mã (trang thị trường)
   */
  function create({ itemsByCode, notes = new Map() }) {
    const el = document.createElement("div");
    el.id = "pv";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Ảnh sản phẩm");
    el.innerHTML = `<button type="button" class="x" aria-label="Đóng">✕</button><img alt="" /><div class="cap"></div>`;
    document.body.append(el);

    const img = el.querySelector("img");
    const cap = el.querySelector(".cap");
    let pinned = false;
    let anchor = { x: 0, y: 0 };

    function fill(item) {
      const src = url("image/" + item.img);
      if (img.getAttribute("src") !== src) {
        el.classList.remove("no-img");
        img.src = src;
      }
      img.alt = item.code;

      const pageNote = item.kind === "page" ? " · không cắt riêng được, tìm mã trên trang" : "";
      const note = notes.get(item.code);
      cap.innerHTML = `
        <b>${e(item.code)}</b><span class="kind ${e(item.kind)}">${KIND_LABEL[item.kind] || ""}</span>
        <div>${e(productPath(item))}</div>
        <div class="muted">Trang in ${item.page} · trang PDF ${item.pdfPage}${pageNote}</div>
        ${note ? `<div class="note">${e(note)}</div>` : ""}
        <div class="missing">Chưa có ảnh cho mã này.</div>`;
    }

    function place(x, y) {
      anchor = { x, y };
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      let left = x + CURSOR_OFFSET;
      let top = y + CURSOR_OFFSET;
      if (left + w > innerWidth - VIEWPORT_MARGIN) left = x - w - CURSOR_OFFSET;
      if (left < VIEWPORT_MARGIN) left = Math.max(VIEWPORT_MARGIN, (innerWidth - w) / 2);
      if (top + h > innerHeight - VIEWPORT_MARGIN) top = innerHeight - h - VIEWPORT_MARGIN;
      if (top < VIEWPORT_MARGIN) top = VIEWPORT_MARGIN;
      el.style.left = left + "px";
      el.style.top = top + "px";
    }

    function show(code, x, y, pin) {
      const item = itemsByCode.get(code);
      if (!item) return;
      fill(item);
      pinned = Boolean(pin);
      el.classList.toggle("pinned", pinned);
      el.classList.add("on");
      place(x, y);
    }

    function hide(force) {
      if (pinned && !force) return;
      pinned = false;
      el.classList.remove("on", "pinned");
    }

    // Ảnh tải xong thì kích thước khung đổi → đặt lại vị trí.
    img.addEventListener("load", () => {
      el.classList.remove("no-img");
      if (el.classList.contains("on")) place(anchor.x, anchor.y);
    });
    img.addEventListener("error", () => el.classList.add("no-img"));

    document.addEventListener("pointerover", (event) => {
      const chip = event.target.closest(CODE_SELECTOR);
      if (chip && event.pointerType === "mouse" && !pinned) show(chip.dataset.code, event.clientX, event.clientY, false);
    });
    document.addEventListener("pointermove", (event) => {
      if (!pinned && el.classList.contains("on") && event.target.closest(CODE_SELECTOR)) {
        place(event.clientX, event.clientY);
      }
    });
    document.addEventListener("pointerout", (event) => {
      const chip = event.target.closest(CODE_SELECTOR);
      if (chip && !chip.contains(event.relatedTarget)) hide(false);
    });
    document.addEventListener("click", (event) => {
      const chip = event.target.closest(CODE_SELECTOR);
      if (chip) {
        const rect = chip.getBoundingClientRect();
        show(chip.dataset.code, rect.left, rect.bottom, true);
        return;
      }
      if (event.target.closest("#pv .x") || (pinned && !el.contains(event.target))) hide(true);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hide(true);
    });

    return { show, hide };
  }

  TL.Preview = { create };
})(window.TL);
