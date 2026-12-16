/* Compatibilidade com navegadores antigos (Android WebView, Samsung Internet, iOS antigo).
   Acrescenta classes em <html> quando falta suporte e emula as unidades "cqw".
   Para testar no computador, abra a página com ?compat no endereço. */
(function () {
  var d = document.documentElement;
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
