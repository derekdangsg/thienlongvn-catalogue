/**
 * Thu gọn / mở rộng CATE: nút "Thu gọn tất cả", "Mở tất cả", nút theo BU và tiêu đề cột BU.
 */
(function (TL) {
  "use strict";

  const { $$ } = TL.utils;
  const MOBILE_QUERY = window.matchMedia("(max-width: 760px)");

  /**
   * @param {object} options
   * @param {HTMLElement} options.toolbar
   * @param {HTMLElement} options.board
   * @param {Function} [options.onCollapseAll]
   */
  function create({ toolbar, board, onCollapseAll = () => {} }) {
    const allCates = () => $$("details.cate", board);
    const catesOf = (buKey) => $$(`details.cate[data-bu="${buKey}"]`, board);
    const isBuOpen = (buKey) => {
      const cates = catesOf(buKey);
      return cates.length > 0 && cates.every((d) => d.open);
    };

    /** Đồng bộ trạng thái aria-pressed của các nút BU. */
    function sync() {
      $$(".bubtn", toolbar).forEach((btn) => btn.setAttribute("aria-pressed", String(isBuOpen(btn.dataset.bu))));
    }

    let syncQueued = false;
    function queueSync() {
      if (syncQueued) return;
      syncQueued = true;
      requestAnimationFrame(() => {
        syncQueued = false;
        sync();
      });
    }

    function setAll(open) {
      allCates().forEach((d) => (d.open = open));
      sync();
    }

    function toggleBu(buKey) {
      const open = !isBuOpen(buKey);
      catesOf(buKey).forEach((d) => (d.open = open));
      sync();
      return open;
    }

    /** Mở CATE chứa phần tử (dùng khi tìm kiếm / định vị mã). */
    function reveal(element) {
      const details = element.closest("details.cate");
      if (details) details.open = true;
    }

    function scrollToColumn(buKey) {
      const col = board.querySelector(`.col[data-bu="${buKey}"]`);
      if (col) setTimeout(() => col.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    }

    toolbar.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-action]");
      if (!btn) return;
      switch (btn.dataset.action) {
        case "collapse-all":
          setAll(false);
          onCollapseAll();
          break;
        case "expand-all":
          setAll(true);
          break;
        case "toggle-bu":
          // Điện thoại: mở BU xong thì cuộn tới cột đó.
          if (toggleBu(btn.dataset.bu) && MOBILE_QUERY.matches) scrollToColumn(btn.dataset.bu);
          break;
      }
    });

    board.addEventListener("click", (event) => {
      const head = event.target.closest(".buhead");
      if (head) toggleBu(head.dataset.bu);
    });

    // Sự kiện "toggle" không nổi bọt → bắt ở capture phase.
    board.addEventListener("toggle", queueSync, true);

    sync();
    return { sync, reveal };
  }

  TL.Collapse = { create };
})(window.TL);
