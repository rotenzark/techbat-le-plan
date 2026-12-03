/* PLUMBING_V 5 — Bespoke Studio · meccanica invisibile canonica.
   ────────────────────────────────────────────────────────────────
   CONFINE (inviolabile): questo file contiene SOLO plumbing — la meccanica
   che il visitatore non percepisce come design. NIENTE markup di sezioni,
   NIENTE stile, NIENTE struttura: concept, griglia, tipografia, hero e
   animazioni-firma si progettano DA ZERO per ogni cliente (GATE #3).
   Se qui dentro scivola del layout, questo diventa il nuovo scheletro
   condiviso — cioè il difetto "copia-incolla" che il metodo combatte.

   Come si usa: si COPIA nella cartella js/ del sito e si adatta la sola
   costante SITE. Le animazioni-firma del sito si scrivono nel proprio
   main.js DOPO questo file (o in coda a questo file, sotto il marcatore).
   Ogni bug nuovo si corregge QUI (bump PLUMBING_V + changelog nel README)
   e poi nel sito: mai il contrario.

   Fix già incorporati (non rimuovere):
   - ScrollTrigger registrato SUBITO allo script load, MAI dentro l'intro
     o un setTimeout (bug APF #5 del 16/7: race col watchdog → sezioni
     che sparivano allo scroll).
   - Reveal con once:true (niente re-animazioni da zero ri-scorrendo).
   - Watchdog 1,5s che forza visibile e UCCIDE i trigger non scattati.
   - Lightbox su [hidden] + override CSS !important (bug: display:flex
     batteva [hidden] e la lightbox restava visibile).
   - Foto-contenuto MAI lazy (regola workflow §8): il plumbing non tocca
     il loading, ma il lint lo verifica.
   - Orari Europe/Rome con finestre multiple e scavalco di mezzanotte
     (pattern Il Cavallante 18:00–00:30).
   - V5 (3/12/2026, TECHBAT SUCCÈS, siti in francese): la lingua del DOM
     non è più per forza l'italiano. SITE.BASE_LANG (default 'it') è la
     lingua scritta nell'HTML, senza dizionario; prima 'it' era fisso in
     setLang, nell'anello del toggle e nel ripristino da localStorage, e un
     sito francese tornava dall'inglese con <html lang="it">. */

(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) root.classList.add('reduced-motion');

  /* ══════════ CONFIG PER-SITO — l'unica parte da adattare ══════════ */
  var SITE = {
    slug: 'techbat-le-plan',
    /* il numero WhatsApp non c'è ancora: i bottoni portano a #contact; il giorno che arriva si scrive qui (225 + 10 cifre) */
    whatsapp: {
      number: '',
      message: 'Bonjour TECHBAT SUCCÈS, je souhaite des informations.',
      ids: ['enteteWhatsapp', 'heroWhatsapp', 'contactWhatsapp', 'barWhatsapp'],
    },
    /* orari non conosciuti: nessuna tabella né stato (brief comune) */
    hours: {},
    hoursStatusId: 'orarioStato',
    hoursTableSelector: '[data-day]',
    todayClass: 'is-today',
    introId: 'intro',
    introDuration: 1800,
    revealSelector: '.reveal',
    inViewClass: 'in-view',
    breakpointMenu: 1099,
    EN: {
      "m.saute": "Skip to content",
      "m.marque": "TECHBAT SUCCÈS SARL: back to the plan",
      "m.nav": "The sheets",
      "m.langue": "Language",
      "m.menu": "Open the menu",
      "n.plan": "The plan",
      "n.calques": "The layers",
      "n.methode": "The method",
      "n.lots": "The plots",
      "n.notes": "Notes",
      "n.contact": "Contact",
      "h.renvoi": "Subdivision plan · sample",
      "h.titre": "Your land, surveyed, marked out, followed through to the end.",
      "h.chapo": "We work with people who buy land or build in Greater Abidjan, whether they live here or abroad: land surveying, subdivision, plot sales with follow-up of the paperwork to the very end, then construction and finishing work.",
      "h.wa": "Message us on WhatsApp",
      "h.lots": "See the plots",
      "h.siege": "Head office",
      "h.ci": "(Côte&nbsp;d’Ivoire)",
      "p.modi": "What the plan shows",
      "p.b0": "The plots",
      "p.b1": "The terrain",
      "p.d0": "The plots: each plot is numbered and marked out with boundary stones; its colour tells you whether it is available, reserved or sold. Tap a plot to read its sheet.",
      "p.d1": "The terrain: contour lines every metre and spot heights. This is the surveyor’s survey, made before the plots are drawn.",
      "p.titre": "Sample subdivision plan: 36 plots in three blocks",
      "p.desc": "A sample subdivision: 36 plots in three blocks, served by a main road and two laterite side roads, with a green space in the low-lying land and a plot set aside for a public facility. The plan draws itself: the boundary, the contour lines, the roads, then each plot with its boundary stones and its colour. Tap a plot to read its sheet.",
      "p.ex": "SAMPLE PLAN · NOT CONTRACTUAL",
      "p.va": "ROAD A",
      "p.vb": "ROAD B",
      "p.vc": "ROAD C",
      "p.vd": "EXISTING ROAD",
      "p.ev": "GREEN SPACE · LOWLAND",
      "p.re": "RESERVED · FACILITY",
      "p.leg": "Key",
      "p.ld": "Available",
      "p.lr": "Reserved",
      "p.lv": "Sold",
      "p.lb": "Boundary stone",
      "p.lvo": "Laterite road",
      "p.lc": "Contour line",
      "k.ex": "Sample",
      "k.lot": "Plot",
      "k.ilot": "Block",
      "k.surf": "Area",
      "k.dim": "Dimensions",
      "k.etat": "Status",
      "k.prix": "Price",
      "k.prixv": "On request",
      "k.docs": "Documents",
      "k.docsv": "To be confirmed",
      "k.demande": "Ask about this plot",
      "k.prec": "‹ Previous plot",
      "k.suiv": "Next plot ›",
      "k.ed": "Available",
      "k.er": "Reserved",
      "k.voir": "Show on the plan",
      "k.illu": "Illustration",
      "k.illus": "Illustrations",
      "c.renvoi": "The five layers",
      "c.titre": "Five trades, laid one on top of the other",
      "c.chapo": "A plan is drawn in transparent layers, the tracing sheets, laid one over the other. Our five trades work the same way: each one adds its layer to the same piece of land, from the first survey to the finished house.",
      "c.vue": "The sheet in five layers: the survey, the subdivision, sale and follow-up, the building site, the development",
      "c.leg": "The same sheet, split into five layers.",
      "c.cal": "Layer",
      "c.t0": "Land surveying",
      "c.p0": "Measuring the land, setting boundary stones at the corners, setting out the building in the right place. The survey gives the exact shape of the land, its area and its relief.",
      "c.m0a": "Survey",
      "c.m0b": "Boundary marking",
      "c.m0c": "Setting out",
      "c.t1": "Urban and rural subdivision",
      "c.p1": "Dividing a large piece of land into plots, laying out the roads that serve them, numbering and marking out each plot, in town as well as in the countryside.",
      "c.m1a": "Layout",
      "c.m1b": "Roads",
      "c.m1c": "Numbering",
      "c.t2": "Land sales, followed through to the end",
      "c.p2": "Showing you the land, its boundaries and its documents, then staying with you through the paperwork, right to the end of the file.",
      "c.m2a": "Visit",
      "c.m2b": "Documents",
      "c.m2c": "Follow-up",
      "c.t3": "Building and finishing",
      "c.p3": "Building on your land: the structural work (foundations, walls, slab), the second fix, then the finishing: tiling, rendering, painting.",
      "c.m3a": "Structural work",
      "c.m3b": "Second fix",
      "c.m3c": "Finishing",
      "c.t4": "Property development",
      "c.p4": "Designing and building homes ready to live in, from bare land to the finished house.",
      "c.m4a": "Programme",
      "c.m4b": "Construction",
      "c.m4c": "Homes",
      "a.topo": "A surveyor in an orange vest sights through a total station, on laterite ground dotted with survey pegs.",
      "a.lotis": "Aerial view of a subdivision: laterite roads through the greenery, pegged-out plots and the first houses.",
      "a.vente": "A family, seen from behind, walks along a red track towards a pegged-out plot at sunset.",
      "a.chantier": "A two-storey house under construction: columns, block walls, a concrete mixer and piles of sand.",
      "a.finition": "A living room being finished: tiles being laid, a roller, paint tins, glass doors onto the palm trees.",
      "a.promo": "A development of identical villas at dusk, along a curving lit street.",
      "a.borne": "A concrete boundary stone with an orange head, set in red earth among the grass.",
      "t.renvoi": "The traverse",
      "t.titre": "The surveyor’s method",
      "t.chapo": "Before buying or building, we start from the land as it really is. Four stations, always in the same order.",
      "t.s1": "Survey",
      "t.p1": "We measure the land: its boundaries, its area, its relief, what is already there. The result is a dimensioned plan.",
      "t.s2": "Mark out",
      "t.p2": "We set a boundary stone at each corner to mark the limits on the ground, in a way that is visible and lasting.",
      "t.s3": "Set out",
      "t.p3": "Before the foundations, we transfer the plan of the house onto the ground: each corner in the right place, at the right distance from the boundaries.",
      "t.s4": "Check",
      "t.p4": "During and after the works, we check that what has been built matches the plan.",
      "t.bt": "Detail · the boundary stone",
      "t.bp": "A concrete marker with a painted head, set at the corner of the land. On site, it is what tells you where your land ends: on the plan, it is the small orange square.",
      "l.renvoi": "Boundary plans",
      "l.titre": "Sample plots, dimensioned and marked out",
      "l.chapo": "This is how a plot is presented: its dimensions, its four boundary stones, the road that serves it. These sheets are samples: for available land, prices and documents, write to us.",
      "q.renvoi": "Notes",
      "q.titre": "Notes on the sheet",
      "q.chapo": "The questions to ask before buying land, and our answers.",
      "q.q1": "What is the ACD, and why does it matter?",
      "q.r1": "The ACD (arrêté de concession définitive) is the final title deed for urban land in Côte d’Ivoire. Issued by the authorities, it makes you the owner of the land and protects you if anyone disputes it. If a plot does not have an ACD yet, you need to know how far the procedure has got before you buy.",
      "q.q2": "Which documents should you ask for before buying land?",
      "q.r2": "Ask to see the papers for the land and those of the seller: depending on the case, the ACD or the documents needed to obtain it, and the plan of the land with its boundary stones. Check on site that the boundaries match the plan, and have the documents checked with the relevant authorities before you pay.",
      "q.q3": "What does “followed through to the end” mean?",
      "q.r3": "That we do not leave you on your own after the sale: we stay with you through the paperwork, right to the end of the file. The steps depend on each plot: we set them out with you, case by case.",
      "q.q4": "Can you buy while living abroad?",
      "q.r4": "Yes. You can start remotely: a first conversation on WhatsApp, the plan of the land, the documents explained. For anything that has to be done on site, we tell you when and how.",
      "q.q5": "What is boundary marking for, and why do it before building?",
      "q.r5": "Boundary marking sets stones at the corners of the land to mark its limits on the ground. Before building, it stops you building on your neighbour’s land or on a road, and it lets you set out the house exactly where it should stand.",
      "q.q6": "Can you build on my land?",
      "q.r6": "Yes, that is our building and finishing trade: from the structural work to the finishing, on your land, with a house set out in the right place from the start.",
      "x.renvoi": "Contact",
      "x.titre": "Akwaba! Let’s talk about your land.",
      "x.chapo": "For land, a building project or a surveying job, message us on WhatsApp or give us a call. Living abroad? Write to us too: we start with a conversation.",
      "x.tel": "Phone",
      "x.ac": "to be added",
      "x.zone": "The area of our head office: Attinguié, north of Abidjan, along the northern motorway.",
      "f.titre": "Prepare your message",
      "f.nom": "Your name",
      "f.tel": "Phone or WhatsApp",
      "f.objet": "Subject",
      "f.o1": "A plot of land",
      "f.o2": "A building project",
      "f.o3": "A surveying job",
      "f.o4": "Something else",
      "f.msg": "Your message",
      "f.envoi": "Prepare the message",
      "f.demo": "Demo site: this form does not send anything yet. Here is your message, ready to go out on WhatsApp as soon as the number is in place:",
      "z.metiers": "Building and finishing · Property development · Urban and rural subdivision · Land sales followed through to the end · Land surveying",
      "z.contact": "Contact",
      "z.planche": "Sheet",
      "z.demo": "Demo site",
      "z.illus": "Illustrative images",
      "z.indice": "Notes",
      "z.privacy": "Privacy",
      "b.appel": "Call",
      "b.plan": "The plan",
      "l.1": "Plot 1, block 1, 450 m², available",
      "l.2": "Plot 2, block 1, 450 m², available",
      "l.3": "Plot 3, block 1, 500 m², sold",
      "l.4": "Plot 4, block 1, 450 m², available",
      "l.5": "Plot 5, block 1, 450 m², available",
      "l.6": "Plot 6, block 1, 500 m², reserved",
      "l.7": "Plot 7, block 1, 450 m², available",
      "l.8": "Plot 8, block 1, 450 m², available",
      "l.9": "Plot 9, block 2, 480 m², available",
      "l.10": "Plot 10, block 2, 600 m², sold",
      "l.11": "Plot 11, block 2, 540 m², available",
      "l.12": "Plot 12, block 2, 600 m², available",
      "l.13": "Plot 13, block 2, 540 m², reserved",
      "l.14": "Plot 14, block 2, 540 m², reserved",
      "l.15": "Plot 15, block 2, 600 m², available",
      "l.16": "Plot 16, block 2, 540 m², available",
      "l.17": "Plot 17, block 2, 600 m², available",
      "l.18": "Plot 18, block 2, 540 m², sold",
      "l.19": "Plot 19, block 2, 480 m², available",
      "l.20": "Plot 20, block 2, 600 m², available",
      "l.21": "Plot 21, block 2, 600 m², available",
      "l.22": "Plot 22, block 2, 480 m², reserved",
      "l.23": "Plot 23, block 2, 600 m², available",
      "l.24": "Plot 24, block 2, 540 m², available",
      "l.25": "Plot 25, block 3, 432 m², available",
      "l.26": "Plot 26, block 3, 432 m², available",
      "l.27": "Plot 27, block 3, 480 m², sold",
      "l.28": "Plot 28, block 3, 432 m², available",
      "l.29": "Plot 29, block 3, 480 m², available",
      "l.30": "Plot 30, block 3, 432 m², reserved",
      "l.31": "Plot 31, block 3, 432 m², available",
      "l.32": "Plot 32, block 3, 432 m², available",
      "l.33": "Plot 33, block 3, 432 m², available",
      "l.34": "Plot 34, block 3, 432 m², reserved",
      "l.35": "Plot 35, block 3, 480 m², available",
      "l.36": "Plot 36, block 3, 432 m², available"
    },
    LANGS: null,
    RTL: ['ar', 'he', 'fa', 'ur'],
    HOURS_I18N: null,
    BASE_LANG: 'fr',
  };
  /* normalizzazione: EN storico -> LANGS */
  if (!SITE.LANGS) SITE.LANGS = SITE.EN && Object.keys(SITE.EN).length ? { en: SITE.EN } : {};
  var LANG_CODES = Object.keys(SITE.LANGS);   // senza la lingua base, che è il DOM
  var BASE = SITE.BASE_LANG || 'it';
  /* ═════════════════════════════════════════════════════════════════ */

  /* ---------- WhatsApp wiring ---------- */
  if (SITE.whatsapp.number) {
    var waHref = 'https://wa.me/' + SITE.whatsapp.number + '?text=' +
      encodeURIComponent(SITE.whatsapp.message);
    SITE.whatsapp.ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.href = waHref; el.target = '_blank'; el.rel = 'noopener'; }
    });
  }

  /* ---------- GSAP: registrazione IMMEDIATA + reveal + watchdog ---------- */
  var hasGsap = typeof gsap !== 'undefined';
  var hasST = hasGsap && typeof ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function showAllReveals() {
    var els = document.querySelectorAll(SITE.revealSelector);
    els.forEach(function (el) { el.classList.add(SITE.inViewClass); });
    if (hasGsap) {
      if (hasST) {
        els.forEach(function (el) {
          ScrollTrigger.getAll().forEach(function (st) {
            if (st.trigger === el && !st.progress) st.kill();
          });
        });
      }
      gsap.set(els, { opacity: 1, y: 0, x: 0 });
    }
  }
  // FIX FOUC (18/7): il watchdog è SOLO un fallback se GSAP non c'è (o reduced-motion).
  // Rivelare in anticipo tutti i .reveal mentre gli scroll-trigger sono attivi causava il
  // flash (scompaiono/ricompaiono) sotto la piega. Con GSAP attivo, rivelano gli ScrollTrigger.
  setTimeout(function () { if (!hasGsap || reducedMotion) showAllReveals(); }, 1500);

  if (hasGsap && !reducedMotion) {
    // reveal generico: le animazioni-FIRMA del sito vanno oltre questo,
    // ma si registrano ANCHE LORO subito, mai dopo l'intro.
    // ⚠️ REGOLA ANTI-FLASH (18/7): un elemento .reveal deve avere UNA SOLA animazione che
    // ne porta l'opacità a 1. Se un elemento ha una FIRMA che ne anima l'opacità (stagger,
    // timeline, ecc.), ESCLUDILO da qui via SITE.revealSelector (es. '.reveal:not(.mondo)'),
    // altrimenti il reveal generico + la firma si sovrappongono e l'elemento FLASHA.
    // immediateRender:false → lo stato "from" (opacity:0) NON viene ri-applicato ad ogni
    // ScrollTrigger.refresh() (che scatta al window.load mentre scrolli) → niente flash su refresh.
    gsap.utils.toArray(SITE.revealSelector).forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  } else {
    // fallback senza GSAP: IntersectionObserver + classe
    if ('IntersectionObserver' in window && !reducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add(SITE.inViewClass); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(SITE.revealSelector).forEach(function (el) { io.observe(el); });
    } else {
      showAllReveals();
    }
  }

  /* ---------- intro skippabile (NON gate-a nulla) ---------- */
  var intro = document.getElementById(SITE.introId);
  /* ⚠️ L'hook si legge AL MOMENTO DELLA CHIAMATA, mai catturato per valore
     qui. Il codice-firma vive sotto il marcatore di fine plumbing — cioè
     gira DOPO questa riga — quindi `window.bespokeHeroEntrance ||
     function(){}` congelava la funzione vuota e l'entrata dell'hero non
     partiva più: titolo a opacity 0 per sempre, hero vuota sul live.
     (20/7/2026, riprodotto a schermo su Benessere Futuro #159.) */
  function heroEntrance() {
    if (typeof window.bespokeHeroEntrance === 'function') window.bespokeHeroEntrance();
  }
  function hideIntro() {
    if (!intro) return;
    var el = intro; intro = null;
    el.classList.add('hide');
    setTimeout(function () { el.remove(); }, 700);
    heroEntrance();
  }
  // rimozione IMMEDIATA (niente fade): serve quando qualcosa deve stare sopra
  // l'intro subito, es. l'apertura del menu. Durante il fade l'intro resta
  // hit-testable e i link del drawer non sono cliccabili.
  function killIntroNow() {
    if (!intro) return;
    var el = intro; intro = null;
    el.remove();
    heroEntrance();
  }
  if (reducedMotion || !intro) {
    if (intro) { intro.remove(); intro = null; }
    /* ⚠️ setTimeout 0 NON è decorativo: senza intro questo ramo gira in modo
       SINCRONO, cioè PRIMA che il codice-firma — che sta sotto il marcatore
       di fine plumbing, dentro questa stessa IIFE — abbia assegnato
       `window.bespokeHeroEntrance`. Il risultato è un'entrata dell'hero MUTA:
       nessun errore, elementi visibili, animazione semplicemente mai partita.
       Rimandando di un tick la IIFE è conclusa e l'hook esiste.
       (14/8/2026, A.S.FA. Sicilia: misurato h1 a opacity 1 già al load.)
       Cugino del bug `hero-hook-congelato` del 20/7: lì l'hook era catturato
       troppo presto, qui è CHIAMATO troppo presto. */
    setTimeout(heroEntrance, 0);
  } else {
    setTimeout(hideIntro, SITE.introDuration);
    setTimeout(hideIntro, 6000); // safety net: l'intro non può incastrarsi
    intro.addEventListener('click', hideIntro);
  }

  /* ---------- burger menu (inert + focus + Escape + resize) ---------- */
  var burger = document.getElementById('burger');
  /* 26/7/2026 (Il Papiro #168) — IL PANNELLO SI RISOLVE DA `aria-controls`.
     Il canone apriva sempre `#mainNav`, dando per scontato che la nav
     desktop FOSSE anche il drawer. Molti siti invece hanno un drawer
     separato (`#mobile-menu`) con `hidden`, mentre `#mainNav` su mobile è
     `display:none`: il burger aggiungeva `nav-open` a un elemento nascosto
     e il menu non si apriva. È la stessa decisione già presa il 20/7 per
     qa-motion — «è lì che il markup accessibile dice qual è il pannello» —
     che però non era mai rientrata qui. */
  var nav = (function () {
    var byAria = burger && burger.getAttribute('aria-controls');
    return (byAria && document.getElementById(byAria)) || document.getElementById('mainNav');
  })();
  if (burger && nav) {
    var navUsaHidden = nav.hasAttribute('hidden');
    var lastFocus = null;
    var closeNav = function () {
      nav.classList.remove('nav-open');
      if (navUsaHidden) nav.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      if (lastFocus) { lastFocus.focus(); lastFocus = null; }
    };
    var openNav = function () {
      // L'intro ha z-index alto ed è figlia del body: se è ancora a schermo
      // copre il drawer (che vive nello stacking context dell'header) e i link
      // risultano non cliccabili. Aprire il menu chiude l'intro.
      // (bug trovato da qa-motion su Linea Uomo, 19/7/2026 → PLUMBING_V 2)
      if (typeof killIntroNow === 'function') killIntroNow();
      lastFocus = document.activeElement;
      if (navUsaHidden) nav.hidden = false;
      nav.classList.add('nav-open');
      burger.setAttribute('aria-expanded', 'true');
      var first = nav.querySelector('a, button');
      if (first) first.focus();
    };
    burger.addEventListener('click', function () {
      nav.classList.contains('nav-open') ? closeNav() : openNav();
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > SITE.breakpointMenu) closeNav();
    });
  }

  /* ---------- lightbox accessibile ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg) {
    var opener = null;
    var openLb = function (src, alt) {
      lightboxImg.src = src; lightboxImg.alt = alt || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };
    var closeLb = function () {
      lightbox.hidden = true; lightboxImg.src = '';
      document.body.style.overflow = '';
      if (opener) { opener.focus(); opener = null; }
    };
    document.querySelectorAll('[data-full]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opener = btn;
        var img = btn.querySelector('img');
        openLb(btn.getAttribute('data-full'), img ? img.alt : '');
      });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLb();
    });
  }

  /* ---------- orari dinamici Europe/Rome (finestre multiple + scavalco) ---------- */
  function romeNow() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
      });
      var p = f.formatToParts(new Date());
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var get = function (t) { return p.find(function (x) { return x.type === t; }).value; };
      return { day: map[get('weekday')], mins: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMin = function (hm) {
    var a = hm.split(':');
    return parseInt(a[0], 10) * 60 + parseInt(a[1], 10);
  };
  var fmt = function (m) {
    m = m % 1440;
    return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
  };
  var DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HOURS_BASE = {
    it: { open: 'Aperto ora', closesAt: 'chiude alle ', opensToday: 'Chiuso · apre oggi alle ',
          opensOn: 'Chiuso · apre {day} alle ', closed: 'Chiuso', days: DAYS_IT },
    en: { open: 'Open now', closesAt: 'closes at ', opensToday: 'Closed · opens today at ',
          opensOn: 'Closed · opens {day} at ', closed: 'Closed', days: DAYS_EN },
  };
  /* risolve le etichette orari per la lingua richiesta, con fallback en -> it */
  function strings(lang) {
    var custom = (SITE.HOURS_I18N && SITE.HOURS_I18N[lang]) || null;
    var base = HOURS_BASE[lang] || HOURS_BASE.en;
    if (!custom) return base;
    var outp = {};
    Object.keys(HOURS_BASE.it).forEach(function (k) {
      outp[k] = custom[k] !== undefined ? custom[k] : base[k];
    });
    return outp;
  }

  function hoursState() {
    var now = romeNow();
    // finestra del giorno corrente
    var wins = SITE.hours[now.day] || [];
    for (var i = 0; i < wins.length; i++) {
      var s = toMin(wins[i][0]), e = toMin(wins[i][1]);
      if (now.mins >= s && now.mins < Math.min(e, 1440)) {
        return { open: true, day: now.day, closesAt: fmt(e) };
      }
    }
    // coda dopo mezzanotte della sera PRIMA
    var prev = (now.day + 6) % 7;
    var pw = SITE.hours[prev] || [];
    for (var j = 0; j < pw.length; j++) {
      var pe = toMin(pw[j][1]);
      if (pe > 1440 && now.mins < pe - 1440) {
        return { open: true, day: prev, closesAt: fmt(pe) };
      }
    }
    // chiuso: prossima apertura (oggi o nei prossimi 7 giorni)
    for (var k = 0; k < wins.length; k++) {
      if (now.mins < toMin(wins[k][0])) {
        return { open: false, day: now.day, opensToday: fmt(toMin(wins[k][0])) };
      }
    }
    for (var d = 1; d <= 7; d++) {
      var nd = (now.day + d) % 7;
      var nw = SITE.hours[nd] || [];
      if (nw.length) return { open: false, day: now.day, opensDay: nd, opensAt: fmt(toMin(nw[0][0])) };
    }
    return { open: false, day: now.day };
  }

  function renderHours() {
    var el = document.getElementById(SITE.hoursStatusId);
    var st = hoursState();
    document.querySelectorAll(SITE.hoursTableSelector).forEach(function (row) {
      row.classList.toggle(SITE.todayClass,
        parseInt(row.getAttribute('data-day'), 10) === st.day);
    });
    if (!el) return;
    /* V4: le etichette si risolvono per lingua corrente, non con un booleano
       en/it. Fallback a catena lingua -> en -> it, così un sito con AR o FR
       che non traduce lo stato orari resta comunque leggibile. */
    var L = strings(root.lang);
    var txt;
    if (st.open) {
      txt = L.open + ' · ' + L.closesAt + st.closesAt;
    } else if (st.opensToday) {
      txt = L.opensToday + st.opensToday;
    } else if (st.opensAt !== undefined) {
      txt = L.opensOn.replace('{day}', L.days[st.opensDay]) + st.opensAt;
    } else {
      txt = L.closed;
    }
    el.textContent = txt;
  }
  renderHours();
  setInterval(renderHours, 60000);

  /* ---------- i18n overlay (EN sopra l'IT del DOM) ---------- */
  var originals = {}; // attr -> key -> testo IT
  var I18N_ATTRS = [
    ['data-i18n', null],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-placeholder', 'placeholder'],
    ['data-i18n-title', 'title'],
  ];
  function setLang(lang) {
    /* V4: qualunque lingua dichiarata in SITE.LANGS, non più solo 'en'.
       La lingua base (BASE, 'it' di default) resta quella del DOM: nessun
       dizionario, nessuna sostituzione. Una lingua sconosciuta ricade sulla
       base invece di rompere la pagina. */
    root.lang = (lang === BASE || LANG_CODES.indexOf(lang) !== -1) ? lang : BASE;
    root.dir = SITE.RTL.indexOf(root.lang) !== -1 ? 'rtl' : 'ltr';
    var dict = SITE.LANGS[root.lang] || null;
    I18N_ATTRS.forEach(function (pair) {
      var dattr = pair[0], target = pair[1];
      if (!originals[dattr]) originals[dattr] = {};
      document.querySelectorAll('[' + dattr + ']').forEach(function (el) {
        var key = el.getAttribute(dattr);
        var store = originals[dattr];
        /* innerHTML, NON textContent: gli elementi tradotti contengono
           quasi sempre markup (<strong>, <br>) e con textContent il primo
           passaggio a EN lo appiattisce — tornando in italiano il grassetto
           non torna più. I valori del dizionario sono statici e scritti da
           noi. (20/7/2026: la flotta era già così, il boilerplate no.) */
        if (!(key in store)) store[key] = target ? el.getAttribute(target) : el.innerHTML;
        var val = dict && dict[key] !== undefined ? dict[key] : store[key];
        if (target) el.setAttribute(target, val); else el.innerHTML = val;
      });
    });
    renderHours();
    /* stato visivo della coppia di bottoni lingua, se il sito la usa */
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === root.lang;
      b.classList.toggle('is-on', on);
      if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem(SITE.slug + '-lang', lang); } catch (e) {}
  }
  /* 26/7/2026 (Il Papiro #168) — SI CABLANO ENTRAMBE LE FORME DI SELETTORE.
     Il canone conosceva solo il toggle singolo `#langToggle`, ma nella
     flotta esiste da tempo anche la COPPIA di bottoni `[data-lang]`
     (Warsa, Mido…): `i18n-roundtrip` era già stato insegnato a riconoscerle
     il 20/7, il plumbing no. Chi copiava il boilerplate e usava la coppia
     si ritrovava il cambio lingua MORTO, e nessun lint statico se ne
     accorgeva (lo becca solo qa-motion, a runtime). */
  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    /* V4: il toggle singolo CICLA sull'anello ['it', ...LANG_CODES].
       Con due lingue il comportamento è identico a prima (it <-> en). */
    var RING = [BASE].concat(LANG_CODES);
    langToggle.addEventListener('click', function () {
      var i = RING.indexOf(root.lang);
      setLang(RING[(i + 1) % RING.length]);
    });
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  try {
    var saved = localStorage.getItem(SITE.slug + '-lang');
    if (saved && saved !== BASE && LANG_CODES.indexOf(saved) !== -1) setLang(saved);
  } catch (e) {}

  /* ---------- action-bar mobile (opzionale: #actionBar) ---------- */
  var actionBar = document.getElementById('actionBar');
  if (actionBar) {
    var onScroll = function () {
      actionBar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ══════════ FINE PLUMBING — da qui in giù SOLO il codice-firma
     del sito (animazioni e interazioni uniche del cliente), che si
     registra comunque SUBITO, mai dentro setTimeout/intro. ══════════ */

  /* ══════════ TECHBAT SUCCÈS SARL — «Le Plan» (Attinguié, Abidjan) ══════════
     la FIRMA — «le plan qui se trace»: un plan de lotissement d'esempio si traccia linea per linea (la limite, le curve di livello,
     le voies, i lotti uno dopo l'altro coi loro picchetti, poi i colori degli stati e i numeri). Lo stato è M (Les lots / Le relief),
     T (0…1) e V (0 al suo posto; fino a 1 il disegno si solleva e si spegne; da −1 a 0 arriva il prossimo). Senza JS e alla fine:
     Les lots, T = 1, V = 0 (l'HTML). L'attesa (classe nell'head): la planche vuota. Reduced-motion: tutto subito. rAF a tempo,
     guardia 1,5 s, IO al 60 %, resize solo se cambia la larghezza; un gesto durante l'animazione la ferma dov'è.
     I lotti si toccano (anche col dito: nessun touch-action, la pagina scorre) e aprono la loro scheda d'esempio. */
  var DATI = {"vb":[712,860],"via":-16,"tr":[{"w":[[0.04,0.16],[0.04,0.2]]},{"w":[[0.05,0.16],[0.054,0.2]]},{"w":[[0.06,0.16],[0.068,0.2]]},{"w":[[0.07,0.16],[0.082,0.2]]},{"w":[[0.08,0.16],[0.096,0.2]]},{"w":[[0.09,0.16],[0.11,0.2]]},{"w":[[0.1,0.16],[0.124,0.2]]},{"w":[[0.11,0.16],[0.138,0.2]]},{"w":[[0.12,0.16],[0.152,0.2]]},{"w":[[0.13,0.16],[0.166,0.2]]},{"w":[[0.14,0.16],[0.18,0.2]]},{"w":[[0.15,0.16],[0.194,0.2]]},{"w":[[0.16,0.16],[0.208,0.2]]},{"w":[[0.17,0.16],[0.222,0.2]]},{"w":[[0.18,0.16],[0.236,0.2]]},{"w":[[0.19,0.16],[0.25,0.2]]},{"w":[[0.2,0.16],[0.264,0.2]]},{"w":[[0.21,0.16],[0.278,0.2]]},{"w":[[0.4,0.09],[0.5,0.08]]},{"w":[[0.408,0.09],[0.506,0.08]]},{"w":[[0.415,0.09],[0.512,0.08]]},{"w":[[0.423,0.09],[0.518,0.08]]},{"w":[[0.43,0.09],[0.524,0.08]]},{"w":[[0.438,0.09],[0.53,0.08]]},{"w":[[0.445,0.09],[0.536,0.08]]},{"w":[[0.453,0.09],[0.542,0.08]]},{"w":[[0.46,0.09],[0.548,0.08]]},{"w":[[0.468,0.09],[0.554,0.08]]},{"w":[[0.475,0.09],[0.56,0.08]]},{"w":[[0.483,0.09],[0.566,0.08]]},{"w":[[0.49,0.09],[0.572,0.08]]},{"w":[[0.498,0.09],[0.578,0.08]]},{"w":[[0.505,0.09],[0.584,0.08]]},{"w":[[0.513,0.09],[0.59,0.08]]},{"w":[[0.52,0.09],[0.596,0.08]]},{"w":[[0.528,0.09],[0.602,0.08]]},{"w":[[0.535,0.09],[0.608,0.08]]},{"w":[[0.543,0.09],[0.614,0.08]]},{"w":[[0.55,0.09],[0.62,0.08]]},{"w":[[0.558,0.09],[0.626,0.08]]},{"w":[[0.565,0.09],[0.632,0.08]]},{"w":[[0.573,0.09],[0.638,0.08]]},{"w":[[0.58,0.09],[0.644,0.08]]},{"w":[[0.588,0.09],[0.65,0.08]]},{"w":[[0.595,0.09],[0.656,0.08]]},{"w":[[0.603,0.09],[0.662,0.08]]},{"w":[[0.61,0.09],[0.668,0.08]]},{"w":[[0.618,0.09],[0.674,0.08]]},{"w":[[0.625,0.09],[0.68,0.08]]},{"w":[[0.633,0.09],[0.686,0.08]]},{"w":[[0.64,0.09],[0.692,0.08]]},{"w":[[0.648,0.09],[0.698,0.08]]},{"w":[[0.655,0.09],[0.704,0.08]]},{"w":[[0.663,0.09],[0.71,0.08]]},{"w":[[0.12,0.1],[0.12,0.1]]},{"w":[[0.18,0.12],[0.18,0.12]]},{"w":[[0.22,0.12],[0.22,0.12]]},{"w":[[0.26,0.12],[0.26,0.12]]},{"w":[[0.38,0.08],[0.46,0.08]]},{"w":[[0,0.1],[0,0.1]]}],"fa":[{"w":[[0.36,0.08],[0.36,0.08]],"o":[1,0.6]},{"w":[[0.4,0.05],[0.4,0.05]],"o":[1,0.7]},{"w":[[0.41,0.05],[0.41,0.05]],"o":[1,0.7]},{"w":[[0.42,0.05],[0.42,0.05]],"o":[1,0.7]},{"w":[[0.43,0.05],[0.43,0.05]],"o":[1,0.7]},{"w":[[0.44,0.05],[0.44,0.05]],"o":[1,0.7]},{"w":[[0.45,0.05],[0.45,0.05]],"o":[1,0.7]},{"w":[[0.46,0.05],[0.46,0.05]],"o":[1,0.7]},{"w":[[0.47,0.05],[0.47,0.05]],"o":[1,0.7]},{"w":[[0.34,0.08],[0.34,0.08]],"o":[1,0.6]},{"w":[[0.3,0.08],[0.3,0.08]],"o":[1,0.7]},{"w":[[0.4,0.06],[0.4,0.06]],"o":[1,0.5]},{"w":[[0.42,0.08],[0.42,0.08]],"o":[1,0.6]},{"w":[[0.74,0.08],[0.74,0.08]],"o":[1,0]},{"w":[[0.76,0.06],[0.8,0.06]],"o":[1,0.85]},{"w":[[0.744,0.08],[0.744,0.08]],"o":[1,0]},{"w":[[0.764,0.06],[0.803,0.06]],"o":[1,0.85]},{"w":[[0.748,0.08],[0.748,0.08]],"o":[1,0]},{"w":[[0.768,0.06],[0.806,0.06]],"o":[1,0.85]},{"w":[[0.752,0.08],[0.752,0.08]],"o":[1,0]},{"w":[[0.772,0.06],[0.809,0.06]],"o":[1,0.85]},{"w":[[0.756,0.08],[0.756,0.08]],"o":[1,0]},{"w":[[0.776,0.06],[0.812,0.06]],"o":[1,0.85]},{"w":[[0.76,0.08],[0.76,0.08]],"o":[1,0]},{"w":[[0.78,0.06],[0.815,0.06]],"o":[1,0.85]},{"w":[[0.764,0.08],[0.764,0.08]],"o":[1,0]},{"w":[[0.784,0.06],[0.818,0.06]],"o":[1,0.85]},{"w":[[0.768,0.08],[0.768,0.08]],"o":[1,0]},{"w":[[0.788,0.06],[0.821,0.06]],"o":[1,0.85]},{"w":[[0.772,0.08],[0.772,0.08]],"o":[1,0]},{"w":[[0.792,0.06],[0.824,0.06]],"o":[1,0.85]},{"w":[[0.776,0.08],[0.776,0.08]],"o":[1,0]},{"w":[[0.796,0.06],[0.827,0.06]],"o":[1,0.85]},{"w":[[0.78,0.08],[0.78,0.08]],"o":[1,0]},{"w":[[0.8,0.06],[0.83,0.06]],"o":[1,0.85]},{"w":[[0.784,0.08],[0.784,0.08]],"o":[1,0]},{"w":[[0.804,0.06],[0.833,0.06]],"o":[1,0.85]},{"w":[[0.788,0.08],[0.788,0.08]],"o":[1,0]},{"w":[[0.808,0.06],[0.836,0.06]],"o":[1,0.85]},{"w":[[0.792,0.08],[0.792,0.08]],"o":[1,0]},{"w":[[0.812,0.06],[0.839,0.06]],"o":[1,0.85]},{"w":[[0.796,0.08],[0.796,0.08]],"o":[1,0]},{"w":[[0.816,0.06],[0.842,0.06]],"o":[1,0.85]},{"w":[[0.8,0.08],[0.8,0.08]],"o":[1,0]},{"w":[[0.82,0.06],[0.845,0.06]],"o":[1,0.85]},{"w":[[0.804,0.08],[0.804,0.08]],"o":[1,0]},{"w":[[0.824,0.06],[0.848,0.06]],"o":[1,0.85]},{"w":[[0.808,0.08],[0.808,0.08]],"o":[1,0]},{"w":[[0.828,0.06],[0.851,0.06]],"o":[1,0.85]},{"w":[[0.812,0.08],[0.812,0.08]],"o":[1,0]},{"w":[[0.832,0.06],[0.854,0.06]],"o":[1,0.85]},{"w":[[0.816,0.08],[0.816,0.08]],"o":[1,0]},{"w":[[0.836,0.06],[0.857,0.06]],"o":[1,0.85]},{"w":[[0.82,0.08],[0.82,0.08]],"o":[1,0]},{"w":[[0.84,0.06],[0.86,0.06]],"o":[1,0.85]},{"w":[[0.824,0.08],[0.824,0.08]],"o":[1,0]},{"w":[[0.844,0.06],[0.863,0.06]],"o":[1,0.85]},{"w":[[0.828,0.08],[0.828,0.08]],"o":[1,0]},{"w":[[0.848,0.06],[0.866,0.06]],"o":[1,0.85]},{"w":[[0.832,0.08],[0.832,0.08]],"o":[1,0]},{"w":[[0.852,0.06],[0.869,0.06]],"o":[1,0.85]},{"w":[[0.836,0.08],[0.836,0.08]],"o":[1,0]},{"w":[[0.856,0.06],[0.872,0.06]],"o":[1,0.85]},{"w":[[0.84,0.08],[0.84,0.08]],"o":[1,0]},{"w":[[0.86,0.06],[0.875,0.06]],"o":[1,0.85]},{"w":[[0.844,0.08],[0.844,0.08]],"o":[1,0]},{"w":[[0.864,0.06],[0.878,0.06]],"o":[1,0.85]},{"w":[[0.848,0.08],[0.848,0.08]],"o":[1,0]},{"w":[[0.868,0.06],[0.881,0.06]],"o":[1,0.85]},{"w":[[0.852,0.08],[0.852,0.08]],"o":[1,0]},{"w":[[0.872,0.06],[0.884,0.06]],"o":[1,0.85]},{"w":[[0.856,0.08],[0.856,0.08]],"o":[1,0]},{"w":[[0.876,0.06],[0.887,0.06]],"o":[1,0.85]},{"w":[[0.86,0.08],[0.86,0.08]],"o":[1,0]},{"w":[[0.88,0.06],[0.89,0.06]],"o":[1,0.85]},{"w":[[0.864,0.08],[0.864,0.08]],"o":[1,0]},{"w":[[0.884,0.06],[0.893,0.06]],"o":[1,0.85]},{"w":[[0.868,0.08],[0.868,0.08]],"o":[1,0]},{"w":[[0.888,0.06],[0.896,0.06]],"o":[1,0.85]},{"w":[[0.872,0.08],[0.872,0.08]],"o":[1,0]},{"w":[[0.892,0.06],[0.899,0.06]],"o":[1,0.85]},{"w":[[0.876,0.08],[0.876,0.08]],"o":[1,0]},{"w":[[0.896,0.06],[0.902,0.06]],"o":[1,0.85]},{"w":[[0.88,0.08],[0.88,0.08]],"o":[1,0]},{"w":[[0.9,0.06],[0.905,0.06]],"o":[1,0.85]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.9,0.1],[0.9,0.1]],"o":[1,1]},{"w":[[0.95,0.05],[0.288,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.316,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.344,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.358,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.372,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.4,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.428,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.428,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.456,0.06]],"o":[0,1]},{"w":[[0.95,0.05],[0.86,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.872,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.884,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.896,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.908,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.92,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.932,0.05]],"o":[0,1]},{"w":[[0.95,0.05],[0.944,0.05]],"o":[0,1]}],"bo":[{"x":380,"y":528,"w":[[0.465,0.05],[0.545,0.05]]},{"x":676,"y":528,"w":[[0.465,0.05],[0.545,0.05]]},{"x":380,"y":624,"w":[[0.465,0.05],[0.545,0.05]]},{"x":676,"y":624,"w":[[0.465,0.05],[0.545,0.05]]},{"x":36,"y":108,"w":[[0.495,0.05],[0.585,0.05]]},{"x":108,"y":108,"w":[[0.495,0.05],[0.585,0.05]]},{"x":36,"y":208,"w":[[0.495,0.05],[0.585,0.05]]},{"x":108,"y":208,"w":[[0.495,0.05],[0.585,0.05]]},{"x":180,"y":108,"w":[[0.503,0.05],[0.591,0.05]]},{"x":180,"y":208,"w":[[0.503,0.05],[0.591,0.05]]},{"x":260,"y":108,"w":[[0.51,0.05],[0.597,0.05]]},{"x":260,"y":208,"w":[[0.51,0.05],[0.597,0.05]]},{"x":332,"y":108,"w":[[0.518,0.05],[0.603,0.05]]},{"x":332,"y":208,"w":[[0.518,0.05],[0.603,0.05]]},{"x":380,"y":108,"w":[[0.525,0.05],[0.609,0.05]]},{"x":452,"y":108,"w":[[0.525,0.05],[0.609,0.05]]},{"x":380,"y":208,"w":[[0.525,0.05],[0.609,0.05]]},{"x":452,"y":208,"w":[[0.525,0.05],[0.609,0.05]]},{"x":532,"y":108,"w":[[0.533,0.05],[0.615,0.05]]},{"x":532,"y":208,"w":[[0.533,0.05],[0.615,0.05]]},{"x":604,"y":108,"w":[[0.54,0.05],[0.621,0.05]]},{"x":604,"y":208,"w":[[0.54,0.05],[0.621,0.05]]},{"x":676,"y":108,"w":[[0.548,0.05],[0.627,0.05]]},{"x":676,"y":208,"w":[[0.548,0.05],[0.627,0.05]]},{"x":36,"y":248,"w":[[0.555,0.05],[0.633,0.05]]},{"x":100,"y":248,"w":[[0.555,0.05],[0.633,0.05]]},{"x":36,"y":368,"w":[[0.555,0.05],[0.633,0.05]]},{"x":100,"y":368,"w":[[0.555,0.05],[0.633,0.05]]},{"x":180,"y":248,"w":[[0.563,0.05],[0.639,0.05]]},{"x":180,"y":368,"w":[[0.563,0.05],[0.639,0.05]]},{"x":252,"y":248,"w":[[0.57,0.05],[0.645,0.05]]},{"x":252,"y":368,"w":[[0.57,0.05],[0.645,0.05]]},{"x":332,"y":248,"w":[[0.578,0.05],[0.651,0.05]]},{"x":332,"y":368,"w":[[0.578,0.05],[0.651,0.05]]},{"x":380,"y":248,"w":[[0.585,0.05],[0.657,0.05]]},{"x":452,"y":248,"w":[[0.585,0.05],[0.657,0.05]]},{"x":380,"y":368,"w":[[0.585,0.05],[0.657,0.05]]},{"x":452,"y":368,"w":[[0.585,0.05],[0.657,0.05]]},{"x":524,"y":248,"w":[[0.593,0.05],[0.663,0.05]]},{"x":524,"y":368,"w":[[0.593,0.05],[0.663,0.05]]},{"x":604,"y":248,"w":[[0.6,0.05],[0.669,0.05]]},{"x":604,"y":368,"w":[[0.6,0.05],[0.669,0.05]]},{"x":676,"y":248,"w":[[0.608,0.05],[0.675,0.05]]},{"x":676,"y":368,"w":[[0.608,0.05],[0.675,0.05]]},{"x":116,"y":368,"w":[[0.615,0.05],[0.681,0.05]]},{"x":36,"y":488,"w":[[0.615,0.05],[0.681,0.05]]},{"x":116,"y":488,"w":[[0.615,0.05],[0.681,0.05]]},{"x":188,"y":368,"w":[[0.623,0.05],[0.687,0.05]]},{"x":188,"y":488,"w":[[0.623,0.05],[0.687,0.05]]},{"x":252,"y":488,"w":[[0.63,0.05],[0.693,0.05]]},{"x":332,"y":488,"w":[[0.638,0.05],[0.699,0.05]]},{"x":460,"y":368,"w":[[0.645,0.05],[0.705,0.05]]},{"x":380,"y":488,"w":[[0.645,0.05],[0.705,0.05]]},{"x":460,"y":488,"w":[[0.645,0.05],[0.705,0.05]]},{"x":524,"y":488,"w":[[0.653,0.05],[0.711,0.05]]},{"x":604,"y":488,"w":[[0.66,0.05],[0.717,0.05]]},{"x":676,"y":488,"w":[[0.668,0.05],[0.723,0.05]]},{"x":36,"y":528,"w":[[0.675,0.05],[0.729,0.05]]},{"x":108,"y":528,"w":[[0.675,0.05],[0.729,0.05]]},{"x":36,"y":624,"w":[[0.675,0.05],[0.729,0.05]]},{"x":108,"y":624,"w":[[0.675,0.05],[0.729,0.05]]},{"x":180,"y":528,"w":[[0.683,0.05],[0.735,0.05]]},{"x":180,"y":624,"w":[[0.683,0.05],[0.735,0.05]]},{"x":260,"y":528,"w":[[0.69,0.05],[0.741,0.05]]},{"x":260,"y":624,"w":[[0.69,0.05],[0.741,0.05]]},{"x":332,"y":528,"w":[[0.698,0.05],[0.747,0.05]]},{"x":332,"y":624,"w":[[0.698,0.05],[0.747,0.05]]},{"x":116,"y":624,"w":[[0.705,0.05],[0.753,0.05]]},{"x":36,"y":720,"w":[[0.705,0.05],[0.753,0.05]]},{"x":116,"y":720,"w":[[0.705,0.05],[0.753,0.05]]},{"x":188,"y":624,"w":[[0.713,0.05],[0.759,0.05]]},{"x":188,"y":720,"w":[[0.713,0.05],[0.759,0.05]]},{"x":260,"y":720,"w":[[0.72,0.05],[0.765,0.05]]},{"x":332,"y":720,"w":[[0.728,0.05],[0.771,0.05]]},{"x":452,"y":624,"w":[[0.735,0.05],[0.777,0.05]]},{"x":380,"y":720,"w":[[0.735,0.05],[0.777,0.05]]},{"x":452,"y":720,"w":[[0.735,0.05],[0.777,0.05]]},{"x":524,"y":624,"w":[[0.743,0.05],[0.783,0.05]]},{"x":524,"y":720,"w":[[0.743,0.05],[0.783,0.05]]},{"x":604,"y":624,"w":[[0.75,0.05],[0.789,0.05]]},{"x":604,"y":720,"w":[[0.75,0.05],[0.789,0.05]]},{"x":676,"y":720,"w":[[0.758,0.05],[0.795,0.05]]}],"tempi":{"inizio":300,"plan":5600,"sortie":420,"arrivee":460,"planV":3800}};
  var LOTTI = [{"n":1,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":2,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":3,"i":1,"w":20,"h":25,"a":500,"e":"v","v":"B"},{"n":4,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":5,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":6,"i":1,"w":20,"h":25,"a":500,"e":"r","v":"B"},{"n":7,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":8,"i":1,"w":18,"h":25,"a":450,"e":"d","v":"B"},{"n":9,"i":2,"w":16,"h":30,"a":480,"e":"d","v":"B"},{"n":10,"i":2,"w":20,"h":30,"a":600,"e":"v","v":"B"},{"n":11,"i":2,"w":18,"h":30,"a":540,"e":"d","v":"B"},{"n":12,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"B"},{"n":13,"i":2,"w":18,"h":30,"a":540,"e":"r","v":"B"},{"n":14,"i":2,"w":18,"h":30,"a":540,"e":"r","v":"B"},{"n":15,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"B"},{"n":16,"i":2,"w":18,"h":30,"a":540,"e":"d","v":"B"},{"n":17,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"C"},{"n":18,"i":2,"w":18,"h":30,"a":540,"e":"v","v":"C"},{"n":19,"i":2,"w":16,"h":30,"a":480,"e":"d","v":"C"},{"n":20,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"C"},{"n":21,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"C"},{"n":22,"i":2,"w":16,"h":30,"a":480,"e":"r","v":"C"},{"n":23,"i":2,"w":20,"h":30,"a":600,"e":"d","v":"C"},{"n":24,"i":2,"w":18,"h":30,"a":540,"e":"d","v":"C"},{"n":25,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"C"},{"n":26,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"C"},{"n":27,"i":3,"w":20,"h":24,"a":480,"e":"v","v":"C"},{"n":28,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"C"},{"n":29,"i":3,"w":20,"h":24,"a":480,"e":"d","v":"D"},{"n":30,"i":3,"w":18,"h":24,"a":432,"e":"r","v":"D"},{"n":31,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"D"},{"n":32,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"D"},{"n":33,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"D"},{"n":34,"i":3,"w":18,"h":24,"a":432,"e":"r","v":"D"},{"n":35,"i":3,"w":20,"h":24,"a":480,"e":"d","v":"D"},{"n":36,"i":3,"w":18,"h":24,"a":432,"e":"d","v":"D"}];
  /* il plan a (M, T, V) — una sola fonte: la usano _tlp_firma.mjs (l'HTML allo stato finale), main.js (via fai_main.cjs) e la
     prova (firma-prova.mjs). T = 1, V = 0 dà gli stessi attributi dell'HTML; T = 0 gli stessi pixel dell'attesa (il CSS).
     Il plan si traccia: ogni tratto (.pl-trace, pathLength 100) scopre il suo stroke-dashoffset da 100 a 0 nella sua finestra;
     le campiture, i numeri e le scritte (.pl-fa) salgono alla loro opacità di arrivo, che dipende dal modo (Les lots / Le relief);
     i picchetti (.pl-borne) si posano con un piccolo rimbalzo. Col V il disegno si solleva e si spegne (un calco che si toglie);
     da −1 a 0 arriva il prossimo, da sotto. */
  function creaPlan(svg, D) {
    var c01 = function (t) { return Math.max(0, Math.min(1, t)); };
    var r1 = function (n) { return Math.round(n * 10) / 10; };
    var r2 = function (n) { return Math.round(n * 100) / 100; };
    var r3 = function (n) { return Math.round(n * 1000) / 1000; };
    /* la fine di una fase arriva a 1 esatto (#256) */
    var fase = function (t, w) { return t >= w[0] + w[1] - 1e-9 ? 1 : c01((t - w[0]) / w[1]); };
    var dolce = function (u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
    /* il picchetto che si posa: arriva un filo oltre e torna (fine a 1 esatto) */
    var posa = function (u) { if (u >= 1) return 1; var a = 1.70158, b = a + 1, q = u - 1; return 1 + b * q * q * q + a * q * q; };
    var q = function (sel) { return svg.querySelector(sel); };
    var dessin = q('.pl-dessin');
    var uno = function (cl, k) { return q('.' + cl + '[data-k="' + k + '"]'); };
    var tr = D.tr.map(function (_, k) { return uno('pl-trace', k); });
    var fa = D.fa.map(function (_, k) { return uno('pl-fa', k); });
    var bo = D.bo.map(function (_, k) { return uno('pl-borne', k); });
    function disegna(m, t, v) {
      var k, u;
      for (k = 0; k < tr.length; k++) {
        u = dolce(fase(t, D.tr[k].w[m]));
        tr[k].setAttribute('stroke-dashoffset', r2(100 * (1 - u)));
      }
      for (k = 0; k < fa.length; k++) {
        u = dolce(fase(t, D.fa[k].w[m]));
        fa[k].setAttribute('opacity', r3(D.fa[k].o[m] * u));
      }
      for (k = 0; k < bo.length; k++) {
        u = fase(t, D.bo[k].w[m]);
        bo[k].setAttribute('transform', 'translate(' + D.bo[k].x + ' ' + D.bo[k].y + ') scale(' + r3(posa(u)) + ')');
        bo[k].setAttribute('opacity', u > 0 ? '1' : '0');
      }
      dessin.setAttribute('transform', 'translate(0 ' + r1(D.via * v) + ')');
      dessin.setAttribute('opacity', r3(1 - Math.abs(v)));
    }
    var completo = !!dessin && tr.every(Boolean) && fa.every(Boolean) && bo.every(Boolean);
    return { disegna: disegna, completo: completo, n: { tr: tr.length, fa: fa.length, bo: bo.length } };
  }


  var prendi = function (id) { return document.getElementById(id); };
  var figuraF = prendi('plan-firma'), svgF = prendi('planSvg'), leggiF = prendi('planLeggi');
  var PLAN = svgF ? creaPlan(svgF, DATI) : null;
  var BOTTONI = [].slice.call(document.querySelectorAll('.plan__modi button[data-modo]'));
  var TF = DATI.tempi;
  var faseF = 'fatta', modoF = '', rafF = 0, guardiaF = 0, larghezzaAvvioF = 0, corseF = 0, pianoF = null;
  var MF = 0, TT = 1, VF = 0;
  var destinazioneF = { m: 0 };
  var c01 = function (t) { return Math.max(0, Math.min(1, t)); };
  var CURVE = {
    dolce: function (u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; },
    lineare: function (u) { return u; }
  };
  function annunciaF(m) {
    var el = document.querySelector('.plan__d[data-m="' + m + '"]');
    if (leggiF) leggiF.textContent = el ? el.textContent : '';
  }
  function disegnaF(m, t, v) {
    if (m !== MF || figuraF.getAttribute('data-modo') !== String(m)) {
      MF = m;
      figuraF.setAttribute('data-modo', String(m));
      BOTTONI.forEach(function (bt) { bt.setAttribute('aria-pressed', String(+bt.getAttribute('data-modo') === m)); });
    }
    TT = t; VF = v;
    PLAN.disegna(m, t, v);
  }
  /* un piano: tratti { da, a, m, x0: {t, v}, x1: {…}, curva } */
  function fotogrammaF(t) {
    var P = pianoF.piano, cur = null;
    for (var i = 0; i < P.length; i++) if (t >= P[i].da) cur = P[i];
    if (!cur) return;
    var q = t < cur.a ? c01((t - cur.da) / Math.max(1, cur.a - cur.da)) : 1, e = CURVE[cur.curva](q), A = cur.x0, B = cur.x1;
    disegnaF(cur.m, A.t + (B.t - A.t) * e, A.v + (B.v - A.v) * e);
  }
  var st2 = function (t, v) { return { t: t, v: v }; };
  function sorvegliaF() { clearTimeout(guardiaF); guardiaF = setTimeout(chiudiF, 1500); }
  function chiudiF() {
    cancelAnimationFrame(rafF); rafF = 0;
    clearTimeout(guardiaF);
    disegnaF(destinazioneF.m, 1, 0);
    if (figuraF) figuraF.setAttribute('data-firma', 'fatta');
    root.classList.remove('firma-attesa');
    faseF = 'fatta';
  }
  /* un gesto durante un'animazione (o nell'attesa): tutto si ferma dov'è (#244); dall'attesa resta la planche vuota */
  function fermaF() {
    cancelAnimationFrame(rafF); rafF = 0;
    clearTimeout(guardiaF);
    if (root.classList.contains('firma-attesa')) { disegnaF(MF, 0, 0); root.classList.remove('firma-attesa'); }
    else disegnaF(MF, TT, VF);
    if (figuraF) figuraF.setAttribute('data-firma', 'fatta');
    faseF = 'fatta';
  }
  function avviaF(modo, piano) {
    cancelAnimationFrame(rafF); rafF = 0;
    modoF = modo; pianoF = piano;
    root.classList.remove('firma-attesa');
    faseF = 'corre'; if (figuraF) figuraF.setAttribute('data-firma', 'corre');
    larghezzaAvvioF = window.innerWidth;
    var t0 = null, corsa = ++corseF;
    function fotogramma(ts) {
      rafF = 0;
      /* un fotogramma rimasto in coda dopo la chiusura (o di una corsa vecchia) non riapre niente */
      if (faseF !== 'corre' || corsa !== corseF) return;
      if (t0 === null) t0 = ts;
      var t = ts - t0;
      fotogrammaF(t);
      if (t >= pianoF.fine) { chiudiF(); return; }
      sorvegliaF();
      rafF = requestAnimationFrame(fotogramma);
    }
    sorvegliaF();
    rafF = requestAnimationFrame(fotogramma);
  }
  function avviaIntroF() {
    /* dalla classe d'attesa agli attributi senza cambiare un pixel: la planche vuota */
    disegnaF(0, 0, 0);
    destinazioneF = { m: 0 };
    var P = [{ da: 0, a: TF.inizio, m: 0, x0: st2(0, 0), x1: st2(0, 0), curva: 'lineare' }, { da: TF.inizio, a: TF.inizio + TF.plan, m: 0, x0: st2(0, 0), x1: st2(1, 0), curva: 'lineare' }];
    avviaF('intro', { piano: P, fine: TF.inizio + TF.plan });
  }
  /* il gesto: scegliere che cosa mostra il plan. Se è quello che si sta già tracciando, niente; altrimenti tutto si ferma dov'è,
     il disegno si solleva e si spegne (un calco che si toglie), arriva da sotto il prossimo, vuoto, e si ritraccia da capo. */
  function sceltaF(m) {
    if (faseF === 'corre' && destinazioneF.m === m) return;
    if (faseF === 'corre' || root.classList.contains('firma-attesa')) fermaF();
    destinazioneF = { m: m };
    annunciaF(m);
    if (reducedMotion) { chiudiF(); return; }
    var P = [], t = 0, mm = MF, a = st2(TT, VF);
    var passo = function (dura, m2, b, curva) { P.push({ da: t, a: t + dura, m: m2, x0: a, x1: b, curva: curva }); t += dura; a = b; };
    if (a.v >= 0) {
      passo(TF.sortie, mm, st2(a.t, 1), 'dolce');
      a = st2(0, -1);
    }
    passo(TF.arrivee, m, st2(0, 0), 'dolce');
    passo(TF.planV, m, st2(1, 0), 'lineare');
    avviaF('scelta', { piano: P, fine: t });
  }

  /* la firma è «in vista» quando se ne vede almeno il 60% (o il 60% della finestra, se è più alta della finestra); l'altezza è quella
     del documento: all'avvio innerHeight di un telefono può non essere ancora quella vera (#233) */
  function altezzaVista() { return document.documentElement.clientHeight || window.innerHeight || 800; }
  function abbastanza(top, bottom, alto, vh) { return Math.min(bottom, vh) - Math.max(top, 0) >= 0.6 * Math.min(alto, vh); }
  function inVistaF() { var r = svgF.getBoundingClientRect(); return abbastanza(r.top, r.bottom, r.height, altezzaVista()); }

  if (figuraF && svgF && PLAN && PLAN.completo && BOTTONI.length === 2) {
    try { clearTimeout(window.__attesaPlan); } catch (e) {}
    window.__plan = {
      stato: function () {
        return { fase: faseF, modo: modoF, corse: corseF, m: MF, t: TT, v: VF, meta: destinazioneF.m };
      },
      tempi: TF,
    };
    var daFareF = !reducedMotion && root.classList.contains('firma-attesa');
    /* la pagina aperta su una sezione (#contact): il browser ci scorre dopo, la firma non si vedrebbe */
    var ancoraF = location.hash && location.hash.length > 1 && location.hash !== '#planche';
    var inVista = inVistaF();
    /* perché la firma è partita o no (lo legge il check) */
    window.__plan.avvio = { daFare: daFareF, ancora: !!ancoraF, inVista: inVista, top: svgF.getBoundingClientRect().top, vh: altezzaVista() };
    if (!daFareF || ancoraF) chiudiF();
    else if (inVista) avviaIntroF();
    else if ('IntersectionObserver' in window) {
      /* la firma sotto la piega (sul telefono): parte quando se ne vede abbastanza; fino ad allora resta la planche vuota */
      var soglie = []; for (var sg = 0; sg <= 20; sg++) soglie.push(sg / 20);
      var ioF = new IntersectionObserver(function (voci) {
        if (!voci.some(function (v) { return v.isIntersecting && abbastanza(v.boundingClientRect.top, v.boundingClientRect.bottom, v.boundingClientRect.height, altezzaVista()); })) return;
        ioF.disconnect();
        if (faseF === 'fatta' && root.classList.contains('firma-attesa')) avviaIntroF();
      }, { threshold: soglie });
      ioF.observe(svgF);
      window.__plan.avvio.aspetta = true;
    } else chiudiF();
    /* un resize chiude la firma solo se cambia la LARGHEZZA (sul telefono arrivano resize della sola altezza, #228) */
    window.addEventListener('resize', function () {
      if (faseF !== 'corre' || Math.abs(window.innerWidth - larghezzaAvvioF) <= 1) return;
      chiudiF();
    });
    BOTTONI.forEach(function (b) { b.addEventListener('click', function () { sceltaF(+b.getAttribute('data-modo')); }); });
  }

  /* ══ i lotti si toccano: la scheda d'esempio (n°, îlot, voie, m², misure, stato) ══ */
  var TESTI_LOTTO = {
    fr: { e: { d: 'Disponible', r: 'Réservé', v: 'Vendu' }, voie: { A: 'Voie A', B: 'Voie B', C: 'Voie C', D: 'Route existante' }, sep: ',',
      msg: 'Bonjour, je souhaite des informations sur le lot {n} (îlot {i}) du plan d’exemple.', dit: 'Lot {n}, îlot {i} : {a} m², {e}.' },
    en: { e: { d: 'Available', r: 'Reserved', v: 'Sold' }, voie: { A: 'Road A', B: 'Road B', C: 'Road C', D: 'Existing road' }, sep: '.',
      msg: 'Hello, I would like information about plot {n} (block {i}) on the sample plan.', dit: 'Plot {n}, block {i}: {a} m², {e}.' }
  };
  var lottoScelto = 12;
  var lingua = function () { return TESTI_LOTTO[root.lang] ? root.lang : 'fr'; };
  var due = function (n) { return (n < 10 ? '0' : '') + n; };
  var misura = function (n) { return n.toFixed(2).replace('.', TESTI_LOTTO[lingua()].sep); };
  var testoLotto = function (modello, L) {
    var X = TESTI_LOTTO[lingua()];
    return modello.replace('{n}', due(L.n)).replace('{i}', L.i).replace('{a}', L.a).replace('{e}', X.e[L.e].toLowerCase());
  };
  function lottoDati(n) { for (var i = 0; i < LOTTI.length; i++) if (LOTTI[i].n === n) return LOTTI[i]; return null; }
  function scriviScheda() {
    var L = lottoDati(lottoScelto), X = TESTI_LOTTO[lingua()];
    if (!L) return;
    var metti = function (id, v) { var el = prendi(id); if (el && el.textContent !== v) el.textContent = v; };
    metti('ficheN', String(L.n));
    metti('ficheI', String(L.i));
    metti('ficheV', X.voie[L.v]);
    metti('ficheS', L.a + '\u00A0m²');
    metti('ficheD', misura(L.w) + ' × ' + misura(L.h) + '\u00A0m');
    metti('ficheE', X.e[L.e]);
    var e = prendi('ficheE');
    if (e) e.className = 'etat etat--' + L.e;
  }
  function mostraLotto(n, annuncia) {
    var L = lottoDati(n);
    if (!L) return;
    lottoScelto = n;
    if (svgF) [].forEach.call(svgF.querySelectorAll('.pl-lot'), function (g) { g.classList.toggle('is-choisi', +g.getAttribute('data-lot') === n); });
    scriviScheda();
    if (annuncia && leggiF) leggiF.textContent = testoLotto(TESTI_LOTTO[lingua()].dit, L);
  }
  if (svgF) {
    svgF.addEventListener('click', function (e) {
      var g = e.target && e.target.closest ? e.target.closest('.pl-lot') : null;
      if (g) mostraLotto(+g.getAttribute('data-lot'), true);
    });
    svgF.addEventListener('keydown', function (e) {
      var g = e.target && e.target.closest ? e.target.closest('.pl-lot') : null;
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mostraLotto(+g.getAttribute('data-lot'), true); }
    });
  }
  var precB = prendi('lotPrec'), suivB = prendi('lotSuiv');
  if (precB) precB.addEventListener('click', function () { mostraLotto(lottoScelto > 1 ? lottoScelto - 1 : LOTTI.length, true); });
  if (suivB) suivB.addEventListener('click', function () { mostraLotto(lottoScelto < LOTTI.length ? lottoScelto + 1 : 1, true); });
  /* «Voir sur le plan» dalle carte dei lotti d'esempio: sceglie il lotto, poi il link porta al plan */
  [].forEach.call(document.querySelectorAll('[data-voir-lot]'), function (a) {
    a.addEventListener('click', function () { mostraLotto(+a.getAttribute('data-voir-lot'), true); });
  });
  /* «Demander ce lot»: prepara il modulo del contatto col lotto scelto */
  var demande = prendi('ficheDemande');
  if (demande) demande.addEventListener('click', function () {
    var L = lottoDati(lottoScelto), o = prendi('fObjet'), m = prendi('fMsg');
    if (o) o.value = 'terrain';
    if (m && L) m.value = testoLotto(TESTI_LOTTO[lingua()].msg, L);
  });
  scriviScheda();
  /* la scheda segue la lingua (il francese è nel DOM, l'inglese lo scrive il codice) */
  if (window.MutationObserver) new MutationObserver(scriviScheda).observe(root, { attributes: true, attributeFilter: ['lang'] });

  /* ══ il modulo: niente invio, compone il messaggio e lo mostra ══ */
  var modulo = prendi('formulaire');
  if (modulo) modulo.addEventListener('submit', function (e) {
    e.preventDefault();
    var en = lingua() === 'en', val = function (id) { var el = prendi(id); return el ? el.value.trim() : ''; };
    var ogg = prendi('fObjet'), oggT = ogg && ogg.options[ogg.selectedIndex] ? ogg.options[ogg.selectedIndex].textContent : '';
    var righe = [];
    righe.push(en ? 'Hello TECHBAT SUCCÈS,' : 'Bonjour TECHBAT SUCCÈS,');
    if (val('fNom')) righe.push((en ? 'my name is ' : 'je m’appelle ') + val('fNom') + '.');
    righe.push((en ? 'Subject: ' : 'Objet : ') + oggT);
    if (val('fMsg')) righe.push(val('fMsg'));
    if (val('fTel')) righe.push((en ? 'My number: ' : 'Mon numéro : ') + val('fTel'));
    var out = prendi('formMsg'), box = prendi('formRetour');
    if (out) out.textContent = righe.join('\n');
    if (box) { box.hidden = false; }
  });

  /* ══ i calques: il foglio del mestiere che si sta leggendo si accende nell'assonometria ══ */
  var voceCalque = [].slice.call(document.querySelectorAll('.calque[data-c]'));
  var fogliCalque = [].slice.call(document.querySelectorAll('.cq-feuille[data-c]'));
  function accendiCalque(c) {
    voceCalque.forEach(function (v) { v.classList.toggle('est-actif', v.getAttribute('data-c') === c); });
    fogliCalque.forEach(function (f) { f.classList.toggle('est-actif', f.getAttribute('data-c') === c); });
  }
  if ('IntersectionObserver' in window && voceCalque.length) {
    var ioC = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { if (v.isIntersecting) accendiCalque(v.target.getAttribute('data-c')); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    voceCalque.forEach(function (v) { ioC.observe(v); });
  }

  /* ══ la testata segna la planche in cui ti trovi ══ */
  var linkVoci = [].slice.call(document.querySelectorAll('#mainNav a'));
  var bersagliVoci = linkVoci.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function aggiornaVoci() {
    var y = (prendi('entete') || { offsetHeight: 70 }).offsetHeight + 40, ora = -1;
    for (var i = 0; i < bersagliVoci.length; i++) { if (bersagliVoci[i] && bersagliVoci[i].getBoundingClientRect().top <= y) ora = i; }
    linkVoci.forEach(function (a, k) { if (k === ora) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  var tickVoci = 0;
  window.addEventListener('scroll', function () {
    if (tickVoci) return;
    tickVoci = requestAnimationFrame(function () { tickVoci = 0; aggiornaVoci(); });
  }, { passive: true });
  aggiornaVoci();
})();
