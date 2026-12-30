// ============================================================
// 全ページ共通ヘッダー
// ============================================================
// 使い方:
// 各ページの <body> の先頭に、次の1行を置く。
//   <script src="header.js"></script>
//
// ページを増やすときは、下の links に1行足すだけでよい。
// 例: { label: "Blog", href: "Blog.html" },
//
// 現在開いているページのリンクには、自動で下線が付く。
// ============================================================

(function () {
    "use strict";

    // ヘッダーに表示するリンク一覧。順番もここで決まる。
    var links = [
        { label: "Home", href: "./" },
        { label: "Portfolio", href: "Portfolio.html" },
        { label: "ミノガメ図鑑", href: "Zukan.html" },
        { label: "開発記", href: "Kaihatsuki.html" },
        { label: "やったゲーム一覧", href: "Games.html" }
    ];

    // ヘッダーの見た目。色や文字サイズを変えたいときはここを触る。
    var style = document.createElement("style");
    style.textContent = [
        ".navbar {",
        "    display: flex;",
        "    justify-content: center;",
        "    flex-wrap: wrap;",
        "    gap: 14px 48px;",
        "    padding: 18px 20px;",
        "    font-size: 28px;",
        "    font-weight: bold;",
        "}",
        ".navbar a {",
        "    color: white;",
        "    text-decoration: none;",
        "    /* 指で押しやすいよう、タップ範囲を44px以上に広げている */",
        "    display: inline-flex;",
        "    align-items: center;",
        "    min-height: 44px;",
        "    padding: 4px 10px;",
        "}",
        ".navbar a:hover,",
        ".navbar a:focus-visible {",
        "    color: #d9f99d;",
        "    text-decoration: underline;",
        "}",
        ".navbar a[aria-current=\"page\"] {",
        "    /* 今いるページのリンクだけ黄色にして、迷子にならないようにする */",
        "    color: #ffe066;",
        "    text-decoration: underline;",
        "    text-underline-offset: 6px;",
        "}",
        "@media (max-width: 768px) {",
        "    .navbar {",
        "        gap: 10px 28px;",
        "        font-size: 22px;",
        "    }",
        "}"
    ].join("\n");
    document.head.appendChild(style);

    // 現在のページ名を取り出す。トップページは index.html として扱う。
    var currentPage = window.location.pathname.split("/").pop() || "index.html";

    // ナビゲーション本体を作る。
    var nav = document.createElement("nav");
    nav.className = "navbar";
    nav.setAttribute("aria-label", "メインナビゲーション");

    links.forEach(function (link) {
        var a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;

        // Home はトップページ（./ または index.html）で現在地にする。
        var isCurrent =
            (link.href === "./" && currentPage === "index.html") ||
            link.href === currentPage;
        if (isCurrent) {
            a.setAttribute("aria-current", "page");
            // 今いるページにはミノガメの顔アイコンを付ける。
            var icon = document.createElement("img");
            icon.src = "favicon.png";
            icon.alt = "";
            icon.style.width = "26px";
            icon.style.height = "26px";
            icon.style.marginRight = "6px";
            icon.style.borderRadius = "50%";
            a.prepend(icon);
        }

        nav.appendChild(a);
    });

    // このスクリプトが置かれた場所にヘッダーを差し込む。
    var script = document.currentScript;
    script.parentNode.insertBefore(nav, script);
})();
