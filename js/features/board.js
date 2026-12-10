/**
 * Render board BU › CATE › SUB › BRAND › Mã từ dữ liệu.
 * Thứ tự nhóm = thứ tự xuất hiện trong dữ liệu đầu vào (catalogue.js đã sắp sẵn).
 */
(function (TL) {
  "use strict";

  const { escapeHtml: e, groupBy } = TL.utils;

  const RAIL_HTML = `
    <aside class="rail" aria-label="Các cấp phân loại">
      <div class="step" style="--c: #555"><span class="lv lv-bu">BU</span><b>Nhóm ngành hàng | BU</b></div>
      <div class="step"><span class="lv lv-cate">CATE</span><b>Ngành hàng | Cate</b></div>
      <div class="step"><span class="lv lv-sub">SUB</span><b>Ngành hàng con | Sub-Cate</b>(A–Z)</div>
      <div class="step"><span class="lv lv-brand">BRAND</span><b>Thương hiệu - Brand</b></div>
      <div class="step"><span class="lv lv-code">MÃ</span><b>Sản phẩm</b>rê chuột xem ảnh</div>
    </aside>`;

  const renderChip = (item) =>
    `<button type="button" class="code ${e(item.kind)}" data-code="${e(item.code)}">${e(item.code)}<b>${item.page}</b></button>`;

  function renderBrands(items, inSub) {
    return Array.from(groupBy(items, (i) => i.brand), ([brand, list]) => `
      <div class="brand${inSub ? " insub" : ""}">
        <div class="bn"><span class="lv lv-brand">BRAND</span>${e(brand)} · ${list.length}</div>
        <div class="chips">${list.map(renderChip).join("")}</div>
      </div>`).join("");
  }

  function renderCateBody(items) {
    return Array.from(groupBy(items, (i) => i.sub), ([sub, list]) =>
      sub
        ? `<div class="sub"><span class="lv lv-sub">SUB</span>${e(sub)}<em>${list.length}</em></div>${renderBrands(list, true)}`
        : renderBrands(list, false),
    ).join("");
  }

  function renderCate(bu, cate, items) {
    return `
      <details class="cate" data-bu="${bu.key}">
        <summary><span class="lv lv-cate">CATE</span><span class="cn">${e(cate)}</span><em>${items.length}</em></summary>
        <div class="cbody">${renderCateBody(items)}</div>
      </details>`;
  }

  function renderColumn({ bu, items }) {
    const cates = groupBy(items, (i) => i.cate);
    return `
      <section class="col" data-bu="${bu.key}" style="--c: ${bu.color}">
        <button type="button" class="buhead" data-bu="${bu.key}">
          <span class="lv lv-bu">BU</span><span class="bname">${e(bu.name)}<small>${e(bu.nameVi)}</small></span>
          <span class="bcount">${cates.size} CATE · ${items.length} mã</span>
        </button>
        ${Array.from(cates, ([cate, list]) => renderCate(bu, cate, list)).join("")}
      </section>`;
  }

  /**
   * @param {HTMLElement} target
   * @param {{bu: object, items: object[]}[]} columns  mỗi phần tử = 1 cột BU
   * @param {string} emptyMessage  hiển thị khi không có cột nào
   */
  function render(target, columns, emptyMessage) {
    target.style.setProperty("--cols", Math.max(columns.length, 1));
    target.innerHTML = columns.length
      ? RAIL_HTML + columns.map(renderColumn).join("")
      : RAIL_HTML + `<p class="board-empty">${e(emptyMessage)}</p>`;
  }

  TL.Board = { render };
})(window.TL);
