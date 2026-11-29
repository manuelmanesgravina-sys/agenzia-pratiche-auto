(function () {
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Lenis + GSAP (solo se le librerie ci sono) ---------- */
  var hasGsap = window.gsap && window.ScrollTrigger;
  if (window.Lenis) {
    // L'altezza dell'header la gestisce già scroll-padding-top nel CSS: niente offset qui, sennò si somma
    var lenis = new Lenis({ anchors: true, stopInertiaOnNavigate: true, allowNestedScroll: true });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    }
  }

  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      // Comparsa graduale: gli elementi sono visibili di default, li nasconde solo JS
      ScrollTrigger.batch('.reveal', {
        start: 'top 88%',
        once: true,
        onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }); }
      });
      gsap.set('.reveal', { autoAlpha: 0, y: 28 });
      ScrollTrigger.refresh();

      // Entrata del testo dell'hero
      gsap.from('.hero__content > *', { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 });
    });
  }

  /* ---------- Mappa al clic ---------- */
  var mapBtn = document.getElementById('map-load');
  mapBtn.addEventListener('click', function () {
    var map = document.getElementById('map');
    // SEGNAPOSTO: sostituire "Alba CN" con l'indirizzo reale dell'agenzia
    var q = encodeURIComponent('Alba CN');
    map.innerHTML = '<iframe title="Mappa della sede" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + q + '&z=15&output=embed"></iframe>';
    map.classList.add('is-loaded');
  });

  /* ---------- Modulo contatti ---------- */
  var form = document.getElementById('form');
  var status = document.getElementById('form-status');

  // Regole di validazione: restituiscono il messaggio d'errore oppure ''
  var rules = {
    nome: function (v) { v = v.trim(); return !v ? 'Scrivi il tuo nome.' : v.length < 2 ? 'Il nome è troppo corto.' : ''; },
    telefono: function (v) {
      var d = v.replace(/[\s.\-()\/]/g, '');
      if (!d) return 'Scrivi un numero di telefono.';
      return /^\+?\d{6,15}$/.test(d) ? '' : 'Numero non valido: usa solo cifre, ad esempio 333 1234567.';
    },
    servizio: function (v) { return v ? '' : 'Scegli il servizio che ti interessa.'; },
    messaggio: function (v) { return v.length > 1000 ? 'Il messaggio è troppo lungo (max 1000 caratteri).' : ''; },
    privacy: function (v, el) { return el.checked ? '' : 'Serve il consenso per poterti ricontattare.'; }
  };
  window.__formRules = rules; // usato solo per il controllo automatico in console

  function check(el) {
    var msg = rules[el.name](el.value, el);
    var err = document.getElementById(el.getAttribute('aria-describedby'));
    err.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  var fields = Array.prototype.filter.call(form.elements, function (el) { return rules[el.name]; });
  fields.forEach(function (el) {
    // Ricontrolla mentre scrive solo dopo il primo errore, per non disturbare
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () {
      if (el.getAttribute('aria-invalid') === 'true') check(el);
    });
    el.addEventListener('blur', function () { if (el.value) check(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form__status';
    var bad = fields.filter(function (el) { return !check(el); });
    if (bad.length) {
      status.textContent = 'Controlla i campi evidenziati in rosso.';
      status.classList.add('is-error');
      bad[0].focus();
      return;
    }
    // shortcut: nessun invio reale nella preview; collegare un servizio (es. Formspree) prima della messa online
    status.textContent = 'Grazie! Abbiamo ricevuto la tua richiesta: ti ricontatteremo al più presto.';
    status.classList.add('is-ok');
    form.reset();
    fields.forEach(function (el) { el.removeAttribute('aria-invalid'); });
    status.focus();
  });
})();
