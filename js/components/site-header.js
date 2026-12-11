/**
 * Header dùng chung: thanh điều hướng (Catalogue + dropdown thị trường + nút tải PDF) + tiêu đề trang.
 * Dùng: TL.SiteHeader.render(element, { title, metaHtml, activeCountryId })
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  /** File PDF catalogue gốc (tính từ thư mục gốc). Đổi file → chỉ sửa 2 dòng này. */
  const PDF_PATH = "pdf/CATALOGUE 2026 (Single page).pdf";
  const PDF_DOWNLOAD_NAME = "Catalogue-2026-ThienLong.pdf";

  function currentAttr(isCurrent) {
    return isCurrent ? ' aria-current="page"' : "";
  }

  /** Một khu vực trong dropdown: tiêu đề + danh sách nước. */
  function renderRegion(region, activeCountryId) {
    const links = region.countries
      .map(
        (country) =>
          `<li><a href="${url(TL.markets.pagePath(region, country))}"${currentAttr(country.id === activeCountryId)}>` +
          `${escapeHtml(country.name)}</a></li>`,
      )
      .join("");
    return `
      <div class="market-menu__region">
        <div class="market-menu__region-name">${escapeHtml(region.name)}</div>
        <ul>${links}</ul>
      </div>`;
  }

  function renderMarketMenu(activeCountryId) {
    const active = activeCountryId ? TL.markets.findCountry(activeCountryId) : null;
    const label = active ? active.country.name : "Chọn thị trường";
    return `
      <details class="market-menu">
        <summary class="market-menu__toggle${active ? " is-active" : ""}">
          <span class="market-menu__label">Thị trường:</span>
          <span class="market-menu__current">${escapeHtml(label)}</span>
          <span class="market-menu__caret" aria-hidden="true">▾</span>
        </summary>
        <div class="market-menu__panel">
          ${TL.MARKETS.map((region) => renderRegion(region, activeCountryId)).join("")}
        </div>
      </details>`;
  }

  function renderNav(activeCountryId) {
    return `
      <nav class="site-nav" aria-label="Điều hướng chính">
        <a class="site-nav__home" href="${url("index.html")}"${currentAttr(!activeCountryId)}>Catalogue 2026</a>
        ${renderMarketMenu(activeCountryId)}
        <a class="pdf-btn" href="${encodeURI(url(PDF_PATH))}" download="${PDF_DOWNLOAD_NAME}">
          <span aria-hidden="true">⬇</span> Tải Catalogue (PDF)
        </a>
      </nav>`;
  }

  /** Đóng dropdown khi bấm ra ngoài hoặc nhấn Esc. */
  function bindMarketMenu(target) {
    const menu = target.querySelector(".market-menu");
    if (!menu) return;
    document.addEventListener("click", (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  }

  /**
   * @param {HTMLElement} target   phần tử <header id="site-header">
   * @param {object} options
   * @param {string} options.title             tiêu đề H1 (text thuần)
   * @param {string} [options.metaHtml]        dòng mô tả (HTML đã escape)
   * @param {string} [options.activeCountryId] id nước đang xem
   */
  function render(target, { title, metaHtml = "", activeCountryId = "" }) {
    target.innerHTML = `
      ${renderNav(activeCountryId)}
      <h1>${escapeHtml(title)}</h1>
      <div class="meta">${metaHtml}</div>`;
    bindMarketMenu(target);
  }

  /** Cập nhật dòng mô tả sau khi tải xong dữ liệu. */
  function setMeta(target, metaHtml) {
    target.querySelector(".meta").innerHTML = metaHtml;
  }

  TL.SiteHeader = { render, setMeta };
})(window.TL);
