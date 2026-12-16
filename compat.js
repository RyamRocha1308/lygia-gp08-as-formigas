/* Compatibilidade com navegadores antigos (Android WebView, Samsung Internet, iOS antigo).
   Acrescenta classes em <html> quando falta suporte e emula as unidades "cqw".
   Para testar no computador, abra a página com ?compat no endereço. */
(function () {
  var d = document.documentElement;
  try { if (localStorage.getItem("gp08-theme") === "light") d.className += " light"; } catch (e) {}
  var force = /[?&]compat/.test(location.search);
  var ok = function (p, v) { try { return !!(window.CSS && CSS.supports && CSS.supports(p, v)); } catch (e) { return false; } };
  if (force || !ok("aspect-ratio", "1 / 1")) d.className += " no-ar";
  if (!(force || !ok("width", "1cqw"))) return;
  d.className += " no-cq";
  var queued = false;
  function fit() {
    queued = false;
    var list = document.querySelectorAll(".cv");
    for (var i = 0; i < list.length; i++) {
      var w = list[i].getBoundingClientRect().width;
      if (w) list[i].style.setProperty("--u", (w / 100) + "px");
    }
  }
  function ask() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(fit); } }
  window.addEventListener("resize", ask);
  window.addEventListener("load", ask);
  document.addEventListener("DOMContentLoaded", function () {
    if (window.MutationObserver) new MutationObserver(ask).observe(document.body, { childList: true, subtree: true });
    else setInterval(fit, 500);
    ask();
  });
})();

/* Aviso de erro visível (ajuda a diagnosticar em celulares: tire um print e envie ao grupo) */
window.addEventListener("error", function (e) {
  try {
    var b = document.getElementById("errbar");
    if (!b) {
      b = document.createElement("div"); b.id = "errbar";
      b.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:99;background:#8c1d2b;color:#fff;font:12px/1.4 sans-serif;padding:6px 10px";
      (document.body || document.documentElement).appendChild(b);
    }
    b.textContent = "Erro ao carregar: " + (e.message || "desconhecido") + " (" + String(e.filename || "").split("/").pop() + ":" + (e.lineno || "?") + ")";
  } catch (x) {}
});
