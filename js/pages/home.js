/** Trang chủ (index.html): toàn bộ catalogue. */
(function (TL) {
  "use strict";

  const { $ } = TL.utils;

  TL.SiteHeader.render($("#site-header"), {
    title: "Sơ đồ phân cấp Catalogue 2026 · BU › CATE › SUB-CATE › Thương hiệu › Mã sản phẩm",
    metaHtml: TL.CatalogueView.summaryHtml(TL.CATALOGUE) + " · Nguồn: mục lục trang 10–12 của catalogue",
  });
  TL.SiteFooter.render($("#site-footer"));

  TL.CatalogueView.mount({
    toolbar: $("#toolbar"),
    results: $("#res"),
    board: $("#board"),
    items: TL.CATALOGUE,
  });
})(window.TL);
