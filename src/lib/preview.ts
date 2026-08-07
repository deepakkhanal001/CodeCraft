export const PREVIEW_SANDBOX = "allow-scripts";

export const PREVIEW_RESET = `*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#1f2937;background:#fff}`;

const NAV_GUARD = `(function () {
  "use strict";
  function scrollToId(id) {
    if (!id) return false;
    try { id = decodeURIComponent(id); } catch (err) {}
    var el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  function goToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function navigateWithinDemo(href) {
    var hash = "";
    var i = href.indexOf("#");
    if (i !== -1) { hash = href.slice(i + 1); href = href.slice(0, i); }
    if (hash && scrollToId(hash)) return;
    var slug = href.split("?")[0].split("/").pop().replace(/\\.html?$/i, "");
    if (slug && scrollToId(slug)) return;
    if (hash && scrollToId(hash)) return;
    goToTop();
  }
  document.addEventListener("click", function (e) {
    var node = e.target;
    while (node && node.nodeType === 1 && node.tagName !== "A") {
      node = node.parentNode;
    }
    if (!node || node.nodeType !== 1 || node.tagName !== "A") return;
    var a = node;
    var href = (a.getAttribute("href") || "").trim();
    if (href === "" || href === "#") {
      e.preventDefault();
      goToTop();
      return;
    }
    if (href.charAt(0) === "#") {
      e.preventDefault();
      if (!scrollToId(href.slice(1))) goToTop();
      return;
    }
    e.preventDefault();
    navigateWithinDemo(href);
  }, true);
  document.addEventListener("submit", function (e) {
    e.preventDefault();
  }, true);
})();`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildPreviewDocument({
  html,
  css = "",
  js = "",
  title = "Demo Preview",
}: {
  html: string;
  css?: string;
  js?: string;
  title?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>${escapeHtml(title)}</title>
<base target="_self">
<style>${PREVIEW_RESET}${css}</style>
</head>
<body>
${html}
<script>
${NAV_GUARD}
${js}
<\/script>
</body>
</html>`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function previewUrl(title: string): string {
  const slug = slugify(title) || "demo";
  return `https://${slug}.demo.local/`;
}
