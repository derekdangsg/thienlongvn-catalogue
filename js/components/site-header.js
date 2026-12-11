/**
 * Header dùng chung: thanh điều hướng (Catalogue + dropdown thị trường + nút xem/tải PDF) + tiêu đề trang.
 * Dùng: TL.SiteHeader.render(element, { title, metaHtml, activeCountryId })
 */
(function (TL) {
  "use strict";

  const { escapeHtml, url } = TL.utils;

  /**
   * Catalogue PDF lưu trên Google Drive (file > 100 MB không đưa lên GitHub/Cloudflare được).
   * Đổi file → chỉ thay ID: phần giữa "/file/d/" và "/view" trong link chia sẻ Drive.
   * File trên Drive phải để chế độ "Bất kỳ ai có đường liên kết" thì người xem mới mở được.
   */
  const PDF_DRIVE_ID = "1yv-2VAnHjqjPGRV9dSrzcg8e7HobWzG3";
  const PDF = {
    view: `https://drive.google.com/file/d/${PDF_DRIVE_ID}/view`,
    // File > 100 MB: link "uc?export=download" chỉ mở trang cảnh báo "không quét được virus".
    // "confirm=t" bỏ qua trang đó → trình duyệt tải file về ngay.
    download: `https://drive.usercontent.google.com/download?id=${PDF_DRIVE_ID}&export=download&confirm=t`,
  };

  /** Logo FlexOffice ở góc trái header. Đổi logo → thay file này (PNG/SVG/WebP đều được, nhớ sửa đuôi). */
  const LOGO_SRC = "image/brand/FlexOFF_main.png";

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
        <a class="site-nav__home site-nav__logo" href="${url("index.html")}"${currentAttr(!activeCountryId)}
           title="FlexOffice – về trang chủ">
          <img src="${url(LOGO_SRC)}" alt="FlexOffice" width="624" height="143"
               onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'site-nav__logo-text',textContent:'FlexOffice'}))">
        </a>
        ${renderMarketMenu(activeCountryId)}
        <div class="pdf-actions">
          <a class="pdf-btn" href="${PDF.view}" target="_blank" rel="noopener"
             title="Mở catalogue trên Google Drive">
            <span aria-hidden="true">↗</span> Xem Catalogue (PDF)
          </a>
          <a class="pdf-btn pdf-btn--ghost" href="${PDF.download}" rel="noopener" download
             title="Tải file PDF catalogue về máy">
            <span aria-hidden="true">↓</span> Tải PDF
          </a>
        </div>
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
