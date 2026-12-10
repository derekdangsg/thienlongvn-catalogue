/**
 * Footer dùng chung: danh sách thị trường theo khu vực + ghi chú nguồn dữ liệu.
 * Dùng: TL.SiteFooter.render(element)
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  function renderRegion(region) {
    const items = region.countries
      .map((country) => `<li><a href="${url(TL.markets.pagePath(region, country))}">${escapeHtml(country.name)}</a></li>`)
      .join("");
    return `
      <section class="site-footer__region">
        <h2>${escapeHtml(region.name)}</h2>
        <ul>${items}</ul>
      </section>`;
  }

  function render(target) {
    target.innerHTML = `
      <div class="site-footer__markets">${TL.MARKETS.map(renderRegion).join("")}</div>
      <p class="site-footer__note">
        Nguồn: Catalogue 2026 FlexOffice / Thiên Long, mục lục trang 10–12.
        Mã đọc tự động từ ảnh mục lục, nên đối chiếu catalogue gốc trước khi báo giá hoặc đặt hàng.
        Tài liệu tra cứu nội bộ.
      </p>`;
  }

  TL.SiteFooter = { render };
})(window.TL);
