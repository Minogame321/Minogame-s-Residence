// ============================================================
// 全ページ共通ヒーロー（画像＋ページ名＋要約）
// 使い方:
//   <div data-hero data-title="ページ名" data-summary="要約テキスト">
//       （趣味タグなど、要約の下に置きたいものがあればここに）
//   </div>
//   <script src="hero.js"></script>
// 開発記の中の細かいカテゴリページには付けない（2026-12-26 本人の意向）
// ============================================================
(function () {
    "use strict";
    var style = document.createElement("style");
    style.textContent = [
        ".site-hero { background-color:#b9e48c; border-radius:16px; padding:28px; margin-top:16px; text-align:center; box-shadow:0 8px 24px rgba(0,0,0,.16); }",
        ".site-hero img { display:block; width:100%; height:260px; object-fit:contain; margin-bottom:8px; }",
        ".site-hero h1 { margin:0; font-size:52px; line-height:1.2; }",
        ".site-hero .hero-summary { margin:12px 0 0; font-size:20px; line-height:1.7; }",
        "@media (max-width:768px){ .site-hero{padding:22px} .site-hero img{height:160px} .site-hero h1{font-size:38px} }"
    ].join("\n");
    document.head.appendChild(style);
    document.querySelectorAll("[data-hero]").forEach(function (slot) {
        slot.classList.add("site-hero");
        var img = document.createElement("img");
        img.src = "headimage.png"; img.alt = "";
        var h1 = document.createElement("h1");
        h1.textContent = slot.getAttribute("data-title") || "";
        var p = document.createElement("p");
        p.className = "hero-summary";
        p.textContent = slot.getAttribute("data-summary") || "";
        slot.prepend(p); slot.prepend(h1); slot.prepend(img);
    });
})();
