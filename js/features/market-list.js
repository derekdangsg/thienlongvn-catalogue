/**
 * Đọc file market/<region>/<country>.md – danh sách mã bán chạy của một nước.
 *
 * Quy ước file .md (xem market/asean/myanmar.md):
 *   # Tiêu đề                 → dòng "# " đầu tiên (tuỳ chọn)
 *   Đoạn văn thường           → mô tả, hiện phía trên board
 *   - FO-GEL04 | ghi chú      → 1 mã bán chạy; phần sau "|" là ghi chú (tuỳ chọn)
 *   1. FO-057                 → danh sách đánh số cũng được
 *   ## Tiêu đề phụ, <!-- … --> → bỏ qua, dùng để chia nhóm / ghi chú nội bộ
 */
(function (TL) {
  "use strict";

  const { normalizeCode } = TL.utils;

  const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s+(.+)$/;
  const H1 = /^#\s+(.+)$/;
  const SUB_HEADING = /^#{2,6}\s/;

  /** @returns {{ title: string, description: string[], entries: {code: string, note: string}[] }} */
  function parse(markdown) {
    const text = markdown.replace(/<!--[\s\S]*?-->/g, "");
    const result = { title: "", description: [], entries: [] };

    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || SUB_HEADING.test(line)) continue;

      const h1 = line.match(H1);
      if (h1) {
        if (!result.title) result.title = h1[1].trim();
        continue;
      }

      const listItem = line.match(LIST_ITEM);
      if (listItem) {
        const [code, ...noteParts] = listItem[1].split("|");
        const cleanCode = code.replace(/[`*]/g, "").trim();
        if (cleanCode) result.entries.push({ code: cleanCode, note: noteParts.join("|").trim() });
        continue;
      }

      result.description.push(line);
    }
    return result;
  }

  /**
   * Đối chiếu danh sách với catalogue.
   * @returns {{ items: object[], notes: Map<string,string>, missing: string[] }}
   *   items giữ thứ tự catalogue để board nhóm đúng; missing = mã không có trong catalogue.
   */
  function resolve(entries, catalogue) {
    const byKey = new Map(catalogue.map((item) => [normalizeCode(item.code), item]));
    const wanted = new Set();
    const notes = new Map();
    const missing = [];

    for (const { code, note } of entries) {
      const item = byKey.get(normalizeCode(code));
      if (!item) {
        missing.push(code);
        continue;
      }
      wanted.add(item);
      if (note) notes.set(item.code, note);
    }

    return { items: catalogue.filter((item) => wanted.has(item)), notes, missing };
  }

  /** Tải và phân tích file .md. Cần mở trang qua web server (fetch bị chặn với file://). */
  async function load(path) {
    const response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) throw new Error(`Không tải được ${path} (HTTP ${response.status})`);
    return parse(await response.text());
  }

  TL.MarketList = { parse, resolve, load };
})(window.TL);
