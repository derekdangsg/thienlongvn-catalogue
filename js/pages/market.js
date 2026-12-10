/**
 * Trang thị trường (market/<region>/<country>.html).
 * Đọc <body data-market="<country>">, tải <country>.md cùng thư mục,
 * rồi hiển thị board chỉ gồm các mã bán chạy.
 */
(function (TL) {
  "use strict";

  const { $, escapeHtml: e } = TL.utils;

  const header = $("#site-header");
  const notice = $("#notice");
  const countryId = document.body.dataset.market;
  const match = TL.markets.findCountry(countryId);

  function showNotice(paragraphs, isWarning = false) {
    notice.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
    notice.classList.toggle("notice--warn", isWarning);
    notice.hidden = paragraphs.length === 0;
  }

  function mountBoard(items, notes, emptyMessage) {
    return TL.CatalogueView.mount({
      toolbar: $("#toolbar"),
      results: $("#res"),
      board: $("#board"),
      items,
      notes,
      emptyMessage,
    });
  }

  async function init() {
    TL.SiteFooter.render($("#site-footer"));

    if (!match) {
      TL.SiteHeader.render(header, { title: "Không tìm thấy thị trường" });
      showNotice([`Chưa khai báo thị trường "${e(countryId)}" trong js/data/markets.js.`], true);
      return;
    }

    const { country } = match;
    const mdFile = `${country.id}.md`;
    TL.SiteHeader.render(header, {
      title: `${country.name} · Sản phẩm bán chạy`,
      metaHtml: "Đang tải danh sách…",
      activeCountryId: country.id,
    });

    let list;
    try {
      list = await TL.MarketList.load(mdFile);
    } catch (error) {
      TL.SiteHeader.setMeta(header, "Chưa tải được danh sách.");
      showNotice(
        [
          `Không đọc được file <b>${e(mdFile)}</b>.`,
          "Trình duyệt chặn đọc file khi mở trực tiếp (file://). Hãy mở qua web server: GitHub Pages, " +
            "Cloudflare Pages, hoặc VS Code Live Server khi chạy trên máy.",
        ],
        true,
      );
      mountBoard([], new Map(), "Chưa có dữ liệu.");
      return;
    }

    const { items, notes, missing } = TL.MarketList.resolve(list.entries, TL.CATALOGUE);
    const { visibleItems } = mountBoard(items, notes, `Chưa có mã nào – cập nhật file ${mdFile}.`);

    if (list.title) document.title = `${list.title} – Catalogue 2026`;
    TL.SiteHeader.setMeta(
      header,
      visibleItems.length
        ? `${TL.CatalogueView.summaryHtml(visibleItems)} · Nguồn: ${e(mdFile)}`
        : `0 mã · Nguồn: ${e(mdFile)}`,
    );

    const paragraphs = list.description.map(e);
    if (missing.length) {
      paragraphs.push(
        `<b>${missing.length} mã không có trong catalogue</b> (kiểm tra lại chính tả): ${missing.map(e).join(", ")}`,
      );
    }
    showNotice(paragraphs, missing.length > 0);
  }

  init();
})(window.TL);
