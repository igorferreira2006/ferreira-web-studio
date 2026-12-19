/* ==========================================================================
   Ferreira Web Studio — comportamento
   ========================================================================== */

(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     CONFIGURAÇÃO
     Informe o número do WhatsApp com código do país e DDD, somente dígitos.
     Exemplo (Brasil, DDD 13): "5513999999999"
     Número atual: +55 21 99360-6751.
     ---------------------------------------------------------------------- */
  const WHATSAPP_NUMBER = "5521993606751";
  const WHATSAPP_MESSAGE =
    "Olá! Vim pelo site da Ferreira Web Studio e gostaria de solicitar um orçamento.";

  document.documentElement.classList.add("js");

  /* Links de WhatsApp ---------------------------------------------------- */
  const waBase = WHATSAPP_NUMBER
    ? "https://wa.me/" + WHATSAPP_NUMBER.replace(/\D/g, "")
    : "https://wa.me/";
  const waUrl = waBase + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll(".js-whatsapp").forEach(function (el) {
    el.setAttribute("href", waUrl);
  });

  /* Ano automático ------------------------------------------------------- */
  const year = document.getElementById("ano");
  if (year) year.textContent = new Date().getFullYear();

  /* Menu mobile ---------------------------------------------------------- */
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* Cabeçalho: borda ao rolar -------------------------------------------- */
  const header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Link ativo no menu --------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-list a"));
  const sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    /* Revelação suave ao rolar ------------------------------------------- */
    const reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Imagens opcionais: se não existirem, mantém o espaço reservado ------ */
  document.querySelectorAll("[data-project-image]").forEach(function (img) {
    const drop = function () { img.remove(); };
    img.addEventListener("error", drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });

  /* Logo: usa assets/logo.png se existir; senão mantém o texto ----------- */
  document.querySelectorAll("[data-logo]").forEach(function (img) {
    const wrap = img.parentElement;
    const ok = function () { wrap.classList.add("has-logo"); };
    if (img.complete && img.naturalWidth > 0) ok();
    else img.addEventListener("load", ok);
  });
})();
