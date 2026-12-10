/**
 * Tìm mã: gõ một phần mã → tô sáng mã trên board, mở CATE chứa mã, liệt kê kết quả.
 */
(function (TL) {
  "use strict";

  const { escapeHtml: e, normalizeCode, productPath } = TL.utils;
  const MAX_RESULTS = 50;

  /**
   * @param {object} options
   * @param {HTMLInputElement} options.input
   * @param {HTMLElement} options.results
   * @param {object[]} options.items
   * @param {Map<string, HTMLElement>} options.chips   mã → nút trên board
   * @param {(chip: HTMLElement) => void} options.onReveal  mở CATE chứa mã
   * @param {() => void} options.onRevealDone
   * @param {(code: string) => void} options.onSelect  bấm vào một kết quả
   */
  function create({ input, results, items, chips, onReveal, onRevealDone, onSelect }) {
    // Chuẩn hoá trước một lần → mỗi lần gõ chỉ còn so khớp chuỗi.
    const index = items.map((item) => ({ item, key: normalizeCode(item.code) }));

    function renderResults(matches) {
      if (!matches.length) {
        results.textContent = "Không tìm thấy mã này trong danh sách.";
        return;
      }
      const rows = matches
        .slice(0, MAX_RESULTS)
        .map(
          (item) =>
            `<button type="button" class="r" data-code="${e(item.code)}"><b>${e(item.code)}</b>` +
            `<small>  ${e(productPath(item))} · trang ${item.page}</small></button>`,
        )
        .join("");
      const more = matches.length > MAX_RESULTS
        ? `… còn ${matches.length - MAX_RESULTS} kết quả, gõ thêm ký tự để thu hẹp.`
        : "";
      results.innerHTML = rows + more;
    }

    function run() {
      const query = normalizeCode(input.value);
      const matches = query ? index.filter((entry) => entry.key.includes(query)).map((entry) => entry.item) : [];
      const hitCodes = new Set(matches.map((item) => item.code));

      chips.forEach((chip, code) => chip.classList.toggle("hit", hitCodes.has(code)));

      if (!query) {
        results.textContent = "";
        return;
      }
      renderResults(matches);
      matches.forEach((item) => onReveal(chips.get(item.code)));
      onRevealDone();
    }

    input.addEventListener("input", run);
    results.addEventListener("click", (event) => {
      const row = event.target.closest(".r[data-code]");
      if (row) onSelect(row.dataset.code);
    });
  }

  TL.Search = { create };
})(window.TL);
