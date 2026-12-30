// ============================================================
// 全ページ共通フッター
// ============================================================
// 使い方:
// 各ページの </body> の直前に、次の1行を置く。
//   <script src="footer.js"></script>
//
// リンクを増やすときは、下の links に1行足すだけでよい。
// 著作権表示は置かない（2026-12-24 本人の意向）。
// ============================================================

(function () {
    "use strict";

    // フッターに表示するリンク一覧。順番もここで決まる。
    var links = [
        { label: "Home", href: "./" },
        { label: "Portfolio", href: "Portfolio.html" },
        { label: "ミノガメ図鑑", href: "Zukan.html" },
        { label: "開発記", href: "Kaihatsuki.html" },
        { label: "やったゲーム一覧", href: "Games.html" },
        { label: "𝕏 @openminogame", href: "https://x.com/openminogame" }
    ];

    // フッターの見た目。色や文字サイズを変えたいときはここを触る。
    var style = document.createElement("style");
    style.textContent = [
        ".site-footer {",
        "    margin-top: 40px;",
        "    padding: 28px 20px 32px;",
        "    background-color: #17324a;",
        "    text-align: center;",
        "}",
        ".site-footer nav {",
        "    display: flex;",
        "    justify-content: center;",
        "    flex-wrap: wrap;",
        "    gap: 10px;",
        "    margin-bottom: 18px;",
        "}",
        ".site-footer a {",
        "    color: #17324a;",
        "    background-color: #ffe066;",
        "    border-radius: 999px;",
        "    /* 指で押しやすいよう、タップ範囲を44px以上に広げている */",
        "    display: inline-flex;",
        "    align-items: center;",
        "    min-height: 44px;",
        "    padding: 8px 18px;",
        "    font-weight: bold;",
        "    text-decoration: none;",
        "}",
        ".site-footer a:hover,",
        ".site-footer a:focus-visible {",
        "    background-color: #ffd43b;",
        "    text-decoration: underline;",
        "}",
        "/* 今いるページのピルだけ白くして目立たせる */",
        ".site-footer a[aria-current=\"page\"] {",
        "    background-color: #ffffff;",
        "    box-shadow: inset 0 0 0 2px #17324a;",
        "}",
        ".site-footer .back-to-top {",
        "    color: #17324a;",
        "    background-color: #ffe066;",
        "    border: 2px solid rgba(23,50,74,.35);",
        "    border-radius: 999px;",
        "    padding: 12px 26px;",
        "    font-size: 17px;",
        "    font-weight: bold;",
        "    cursor: pointer;",
        "    box-shadow: 0 4px 0 rgba(0,0,0,.45);",
        "}",
        ".site-footer .back-to-top:hover,",
        ".site-footer .back-to-top:focus-visible {",
        "    background-color: #ffd43b;",
        "    text-decoration: underline;",
        "}"
    ].join("\n");
    document.head.appendChild(style);

    // フッター本体を作る。
    var footer = document.createElement("footer");
    footer.className = "site-footer";

    var nav = document.createElement("nav");
    nav.setAttribute("aria-label", "フッターナビゲーション");
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    links.forEach(function (link) {
        var a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;
        // 今いるページのピルには目印を付ける（Xリンクは対象外）。
        var isCurrent =
            (link.href === "./" && currentPage === "index.html") ||
            link.href === currentPage;
        if (isCurrent) {
            a.setAttribute("aria-current", "page");
            // 今いるページにはミノガメの顔アイコンを付ける。
            var icon = document.createElement("img");
            icon.src = "favicon.png";
            icon.alt = "";
            icon.style.width = "22px";
            icon.style.height = "22px";
            icon.style.marginRight = "6px";
            icon.style.borderRadius = "50%";
            a.prepend(icon);
        }
        nav.appendChild(a);
    });
    footer.appendChild(nav);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "back-to-top";
    button.textContent = "↑ ページの先頭へ";
    button.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    footer.appendChild(button);

    // このスクリプトが置かれた場所にフッターを差し込む。
    var script = document.currentScript;
    script.parentNode.insertBefore(footer, script);
})();
