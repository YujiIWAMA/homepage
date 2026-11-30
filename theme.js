// ライト／ダーク切り替え（通常は編集不要）
// ・何も選んでいないときはライトモード（端末の設定には従わない）
// ・ヘッダー右上のボタンで切り替えると，その選択をブラウザに記憶する
// ・<head> で読み込むことで，ページ表示時の一瞬のチラつきを防ぐ
(function () {
  var KEY = "theme";
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function current() {
    var s = saved();
    return s === "dark" ? "dark" : "light"; // 既定はライト
  }
  function apply(t) { root.setAttribute("data-theme", t); }

  apply(current());

  var en = (root.getAttribute("lang") || "").indexOf("en") === 0;
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';

  function label(btn) {
    var dark = current() === "dark";
    // ボタンには「押すと切り替わる先」のアイコンを表示
    btn.innerHTML = dark ? SUN : MOON;
    var text = en ? (dark ? "Switch to light mode" : "Switch to dark mode")
                  : (dark ? "ライトモードに切り替え" : "ダークモードに切り替え");
    btn.setAttribute("aria-label", text);
    btn.title = text;
  }

  function init() {
    var bar = document.querySelector(".site-header__inner");
    if (!bar) return;
    var tools = document.createElement("div");
    tools.className = "hdr-tools";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    label(btn);
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
      label(btn);
    });
    tools.appendChild(btn);
    var lang = bar.querySelector(".lang");
    if (lang) tools.appendChild(lang); // EN/JA ボタンと並べる
    bar.appendChild(tools);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
