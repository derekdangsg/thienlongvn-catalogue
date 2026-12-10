/**
 * Ghép toolbar + board + thu gọn + xem ảnh + tìm kiếm thành một view.
 * Trang chủ truyền toàn bộ catalogue; trang thị trường truyền danh sách mã bán chạy.
 */
(function (TL) {
  "use strict";

  const { $, $$, escapeHtml: e, groupBy } = TL.utils;
  const LOCATE_PREVIEW_DELAY = 450; // chờ cuộn xong rồi mới mở ảnh

  const visibleUnits = () => TL.BUSINESS_UNITS.filter((bu) => !bu.hidden);

  /** Chia items thành các cột theo thứ tự BU, bỏ BU ẩn và BU rỗng. */
  function buildColumns(items) {
    const byBu = groupBy(items, (item) => item.bu);
    return visibleUnits()
      .map((bu) => ({ bu, items: byBu.get(bu.name) || [] }))
      .filter((col) => col.items.length > 0);
  }

  function renderToolbar(target, units) {
    const buButtons = units
      .map(
        (bu) =>
          `<button type="button" class="bubtn" data-action="toggle-bu" data-bu="${bu.key}" style="--c: ${bu.color}" aria-pressed="false">` +
          `<span class="car">▸</span>${e(bu.name)}</button>`,
      )
      .join("");

    target.innerHTML = `
      <div class="grp">
        <button type="button" class="tbtn" data-action="collapse-all">⊟ Thu gọn tất cả</button>
        <button type="button" class="tbtn" data-action="expand-all">⊞ Mở tất cả</button>
      </div>
      <div class="grp"><span class="lbl">Mở theo BU:</span>${buButtons}</div>
      <input id="q" type="search" placeholder="Tìm mã, ví dụ FO-GEL04, ACM-C010, E-027" autocomplete="off" aria-label="Tìm mã sản phẩm" />`;
  }

  /**
   * Dòng thống kê: "465 mã · 47 CATE · 5 BU · Thương hiệu: FlexOffice <b>282</b> · …"
   * @returns {string} HTML
   */
  function summaryHtml(items) {
    const cateCount = new Set(items.map((i) => i.bu + "|" + i.cate)).size;
    const buCount = new Set(items.map((i) => i.bu)).size;
    const brands = Array.from(groupBy(items, (i) => i.brand), ([brand, list]) => [brand, list.length])
      .sort((a, b) => b[1] - a[1])
      .map(([brand, count]) => `${e(brand)} <b>${count}</b>`)
      .join(" · ");
    return `${items.length} mã · ${cateCount} CATE · ${buCount} BU · Thương hiệu: ${brands}`;
  }

  /**
   * @param {object} options
   * @param {HTMLElement} options.toolbar
   * @param {HTMLElement} options.results
   * @param {HTMLElement} options.board
   * @param {object[]} options.items
   * @param {Map<string,string>} [options.notes]  ghi chú theo mã, hiện trong khung ảnh
   * @param {string} [options.emptyMessage]
   */
  function mount({ toolbar, results, board, items, notes, emptyMessage = "Không có mã nào để hiển thị." }) {
    const columns = buildColumns(items);
    const visibleItems = columns.flatMap((col) => col.items);
    const itemsByCode = new Map(visibleItems.map((item) => [item.code, item]));

    renderToolbar(toolbar, columns.map((col) => col.bu));
    TL.Board.render(board, columns, emptyMessage);

    const chips = new Map($$(".code[data-code]", board).map((chip) => [chip.dataset.code, chip]));
    const preview = TL.Preview.create({ itemsByCode, notes });
    const collapse = TL.Collapse.create({ toolbar, board, onCollapseAll: () => preview.hide(true) });

    function locate(code) {
      const chip = chips.get(code);
      if (!chip) return;
      collapse.reveal(chip);
      collapse.sync();
      chip.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      chip.classList.remove("flash");
      void chip.offsetWidth; // khởi động lại animation
      chip.classList.add("flash");
      setTimeout(() => {
        const rect = chip.getBoundingClientRect();
        preview.show(code, rect.left, rect.bottom, true);
      }, LOCATE_PREVIEW_DELAY);
    }

    TL.Search.create({
      input: $("#q", toolbar),
      results,
      items: visibleItems,
      chips,
      onReveal: collapse.reveal,
      onRevealDone: collapse.sync,
      onSelect: locate,
    });

    return { visibleItems };
  }

  TL.CatalogueView = { mount, summaryHtml };
})(window.TL);
