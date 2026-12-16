"use strict";
/* Menu "Mais" (estilo Instagram) com alternador de aparência claro/escuro.
   Abre pelo botão "Mais" da barra lateral e pelo ícone de três tracinhos do topo (celular). */
(function () {
  var KEY = "gp08-theme";
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function isLight() { return document.documentElement.classList.contains("light"); }
  function apply(light) {
    document.documentElement.classList.toggle("light", light);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", light ? "#ffffff" : "#000000");
  }
  function setLight(light) { apply(light); store.set(KEY, light ? "light" : "dark"); }
  apply(store.get(KEY) === "light");

  var svg = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; };
  var ICON = {
    moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    quiz: svg('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5M12 17.5h.01"/>'),
    back: svg('<path d="M15 4 7 12l8 8"/>'),
    top: svg('<path d="M12 19V5M5 12l7-7 7 7"/>')
  };

  var pop = null, trigger = null;
  function close() {
    if (!pop) return;
    document.body.removeChild(pop.back); document.body.removeChild(pop.box);
    document.removeEventListener("keydown", onKey);
    if (trigger) { trigger.setAttribute("aria-expanded", "false"); try { trigger.focus(); } catch (e) {} }
    pop = null;
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  function mainView(box) {
    box.innerHTML =
      '<button type="button" class="mp-item" data-go="look"><span class="mp-ic">' + (isLight() ? ICON.sun : ICON.moon) + '</span><span>Alternar aparência</span></button>' +
      '<a class="mp-item" href="quiz.html"><span class="mp-ic">' + ICON.quiz + '</span><span>Fazer o quiz</span></a>' +
      '<div class="mp-sep"></div>' +
      '<button type="button" class="mp-item" data-go="top"><span class="mp-ic">' + ICON.top + '</span><span>Voltar ao topo</span></button>';
    box.querySelector('[data-go="look"]').onclick = function () { lookView(box); };
    box.querySelector('[data-go="top"]').onclick = function () { close(); window.scrollTo(0, 0); };
  }
  function lookView(box) {
    box.innerHTML =
      '<div class="mp-head"><button type="button" class="mp-back" aria-label="Voltar">' + ICON.back + '</button><b>Alternar aparência</b><span class="mp-ic">' + (isLight() ? ICON.sun : ICON.moon) + '</span></div>' +
      '<div class="mp-sep"></div>' +
      '<button type="button" class="mp-item mp-switch" role="switch" aria-checked="' + (!isLight()) + '"><span>Modo escuro</span><span class="mp-knobwrap"><i></i></span></button>';
    box.querySelector(".mp-back").onclick = function () { mainView(box); };
    var sw = box.querySelector(".mp-switch");
    sw.onclick = function () {
      setLight(!isLight());
      sw.setAttribute("aria-checked", String(!isLight()));
      box.querySelector(".mp-head .mp-ic").innerHTML = isLight() ? ICON.sun : ICON.moon;
    };
  }

  function open(btn, mode) {
    if (pop) { close(); return; }
    trigger = btn; btn.setAttribute("aria-expanded", "true");
    var back = document.createElement("div"); back.className = "mp-back-layer";
    var box = document.createElement("div"); box.className = "menu-pop"; box.setAttribute("role", "menu");
    back.onclick = close;
    mainView(box);
    document.body.appendChild(back); document.body.appendChild(box);
    var r = btn.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    if (mode === "top") {
      box.style.top = (r.bottom + 6) + "px";
      box.style.right = Math.max(8, vw - r.right) + "px";
    } else {
      box.style.left = Math.max(8, r.left) + "px";
      box.style.bottom = Math.max(8, vh - r.top + 8) + "px";
    }
    pop = { back: back, box: box };
    document.addEventListener("keydown", onKey);
  }

  var more = document.getElementById("moreBtn"), burger = document.getElementById("menuBtn");
  if (more) more.onclick = function (e) { e.stopPropagation(); open(more, "side"); };
  if (burger) burger.onclick = function (e) { e.stopPropagation(); open(burger, "top"); };
})();
