/**
 * Footer dùng chung: logo thương hiệu (FlexOffice, Thiên Long) + người thực hiện.
 * Dùng: TL.SiteFooter.render(element)
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  /** Logo thương hiệu ở cuối trang. Thêm/bớt logo → sửa mảng này. */
  const BRANDS = [
    { name: "FlexOffice", src: "image/brand/FlexOffical.png" },
    { name: "Thiên Long", src: "image/brand/Logo_TLG.png" },
  ];
  /** Người thực hiện trang. */
  const AUTHOR = "DANG DAI DUONG";

  function renderBrand(brand) {
    return `<img src="${url(brand.src)}" alt="${escapeHtml(brand.name)}" title="${escapeHtml(brand.name)}" loading="lazy">`;
  }

  function render(target) {
    target.innerHTML = `
      <div class="site-footer__bottom">
        <div class="site-footer__brands">${BRANDS.map(renderBrand).join("")}</div>
        <p class="site-footer__author">By: ${escapeHtml(AUTHOR)}</p>
      </div>`;
  }

  TL.SiteFooter = { render };
})(window.TL);
