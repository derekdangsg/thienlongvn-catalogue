/**
 * Header dùng chung: thanh điều hướng (Catalogue + các thị trường) + tiêu đề trang.
 * Dùng: TL.SiteHeader.render(element, { title, metaHtml, activeCountryId })
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  function currentAttr(isCurrent) {
    return isCurrent ? ' aria-current="page"' : "";
  }

  function renderNav(activeCountryId) {
    const countryLinks = TL.MARKETS.flatMap((region) =>
      region.countries.map(
        (country) =>
          `<a href="${url(TL.markets.pagePath(region, country))}"${currentAttr(country.id === activeCountryId)}>` +
          `${escapeHtml(country.name)}</a>`,
      ),
    ).join("");

    return `
      <nav class="site-nav" aria-label="Điều hướng chính">
        <a href="${url("index.html")}"${currentAttr(!activeCountryId)}>Catalogue 2026</a>
        <span class="site-nav__label">Thị trường:</span>
        ${countryLinks}
      </nav>`;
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
  }

  /** Cập nhật dòng mô tả sau khi tải xong dữ liệu. */
  function setMeta(target, metaHtml) {
    target.querySelector(".meta").innerHTML = metaHtml;
  }

  TL.SiteHeader = { render, setMeta };
})(window.TL);
