// Language tabs: ?lang=th|en|ja or #th, otherwise the browser language, default English.
(function () {
  var supported = ["en", "th", "ja"];
  function pick() {
    var q = new URLSearchParams(location.search).get("lang") || location.hash.replace("#", "");
    if (supported.indexOf(q) >= 0) return q;
    var nav = (navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < nav.length; i++) {
      var code = String(nav[i]).slice(0, 2).toLowerCase();
      if (supported.indexOf(code) >= 0) return code;
    }
    return "en";
  }
  function show(lang) {
    document.querySelectorAll("section[lang]").forEach(function (s) {
      s.classList.toggle("on", s.getAttribute("lang") === lang);
    });
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.documentElement.lang = lang;
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.addEventListener("click", function () {
        show(b.dataset.lang);
        history.replaceState(null, "", "?lang=" + b.dataset.lang);
      });
    });
    show(pick());
  });
})();
