/* ==========================================================================
   Keloar — Vélos vintage : animations et boutique (JavaScript vanilla)
   Sommaire :
    1. Utilitaires              8. Collection : filtres, tri, « voir plus »
    2. Intro                    9. Fiche vélo (fenêtre + galerie)
    3. En-tête & menu          10. Ma sélection (coups de cœur)
    4. Découpage des titres    11. Curseur & boutons magnétiques
    5. Révélations             12. Compteurs, FAQ
    6. Boucle de défilement    13. Formulaire de demande
    7. Atelier horizontal
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Utilitaires ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
  var euro = function (n) { return n.toLocaleString('fr-FR') + ' €'; };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignoré */ } }
  };
  var session = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignoré */ } }
  };
  var BIKES = {};
  var dataEl = $('#bikes-data');
  if (dataEl) { try { JSON.parse(dataEl.textContent).forEach(function (b) { BIKES[b.id] = b; }); } catch (e) { /* ignoré */ } }
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 2. Intro ---------- */
  var loader = $('.loader');
  var introDone = new Promise(function (resolve) {
    if (!loader || reduce) { if (loader) loader.classList.add('is-done'); root.classList.add('is-loaded'); resolve(); return; }
    var minTime = session.get('keloar-intro') ? 300 : 1900;
    var t0 = Date.now();
    var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
      setTimeout(function () {
        root.classList.add('is-loaded');
        session.set('keloar-intro', '1');
        setTimeout(resolve, 350);
        setTimeout(function () { loader.classList.add('is-done'); }, 1400);
      }, Math.max(0, minTime - (Date.now() - t0)));
    });
  });

  /* ---------- 3. En-tête & menu ---------- */
  var header = $('.site-header');
  var burger = $('.nav-burger');
  var menu = $('#nav-menu');
  function lockScroll(on) { document.body.style.overflow = on ? 'hidden' : ''; }
  function setMenu(open) {
    if (!menu || !burger) return;
    menu.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    var use = $('use', burger); if (use) use.setAttribute('href', open ? '#i-x' : '#i-menu');
    lockScroll(open);
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }
  var backToTop = $('.back-to-top');
  if (backToTop) backToTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- 4. Découpage des titres ---------- */
  function splitWords(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'word';
            var inner = document.createElement('span'); inner.className = 'word-in';
            inner.style.setProperty('--i', i++); inner.textContent = part;
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') { walk(child); }
      });
    })(el);
  }
  $$('[data-split]').forEach(splitWords);
  var manifesto = $('.manifesto-text'), manifestoWords = [];
  if (manifesto) {
    manifesto.innerHTML = manifesto.innerHTML.trim().split(/\s+/).map(function (w) { return '<span class="mw">' + w + '</span>'; }).join(' ');
    manifestoWords = $$('.mw', manifesto);
  }
  $$('.footer-word').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split('').map(function (c, n) { return '<span style="--i:' + n + '">' + c + '</span>'; }).join('');
  });

  /* ---------- 5. Révélations ---------- */
  var revealTargets = $$('[data-split], [data-reveal], [data-reveal-img], .footer-word');
  introDone.then(function () {
    if (!('IntersectionObserver' in window) || reduce) { revealTargets.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var map = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        (map.get(e.target) || []).forEach(function (el) { el.classList.add('is-in'); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) {
      // Une image masquée (clip-path) est vue comme invisible : on observe son parent
      var watch = el.hasAttribute('data-reveal-img') ? el.parentElement : el;
      if (!map.has(watch)) { map.set(watch, []); io.observe(watch); }
      map.get(watch).push(el);
    });
  });

  /* ---------- 6. Boucle de défilement ---------- */
  var progressBar = $('.progress');
  var parallaxEls = reduce ? [] : $$('[data-speed]');
  var process = $('.process'), processTrack = process ? $('.process-track', process) : null, processBar = process ? $('.process-bar span', process) : null;
  var lastY = window.scrollY, ticking = false, horizontal = false;
  function processTravel() {
    var box = processTrack.parentElement, cs = getComputedStyle(box);
    return Math.max(0, processTrack.scrollWidth - (box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
  }
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight, max = document.documentElement.scrollHeight - vh;
    if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (header) {
      header.classList.toggle('is-scrolled', y > 20);
      var open = menu && menu.classList.contains('is-open');
      if (!open && y > 500 && y > lastY + 2) header.classList.add('is-hidden');
      if (y < lastY - 2 || y < 500) header.classList.remove('is-hidden');
    }
    if (backToTop) backToTop.classList.toggle('is-visible', y > 900);
    parallaxEls.forEach(function (el) {
      var box = el.parentElement.getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) return;
      var s = parseFloat(el.getAttribute('data-speed')) || 0.08;
      el.style.transform = 'translate3d(0,' + ((box.top + box.height / 2 - vh / 2) * -s).toFixed(1) + 'px,0) scale(1.16)';
    });
    if (manifestoWords.length && !reduce) {
      var r = manifesto.getBoundingClientRect();
      var on = Math.round(clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1) * manifestoWords.length);
      manifestoWords.forEach(function (w, n) { w.classList.toggle('is-on', n < on); });
    }
    if (horizontal && processTrack) {
      var pr = process.getBoundingClientRect();
      var pp = clamp(-pr.top / (process.offsetHeight - vh), 0, 1);
      processTrack.style.transform = 'translate3d(' + (-pp * processTravel()).toFixed(1) + 'px,0,0)';
      if (processBar) processBar.style.transform = 'scaleX(' + pp + ')';
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- 7. Atelier horizontal ---------- */
  function setupProcess() {
    if (!process || !processTrack) return;
    horizontal = !reduce && window.innerWidth >= 1024;
    process.classList.toggle('is-horizontal', horizontal);
    process.style.height = horizontal ? (window.innerHeight + processTravel()) + 'px' : '';
    if (!horizontal) processTrack.style.transform = '';
  }
  setupProcess();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { setupProcess(); onScroll(); }, 150); });
  window.addEventListener('load', function () { setupProcess(); onScroll(); });
  onScroll();

  /* ---------- 8. Collection : filtres, tri, « voir plus » ---------- */
  var grid = $('#grid');
  var PAGE = 9, shown = PAGE;
  var state = { cat: 'tous', size: '', sort: 'featured' };
  var cards = grid ? $$('.card', grid) : [];
  var moreBtn = $('#more'), moreInfo = $('#more-info'), moreBar = $('#more-bar'), countEl = $('#result-count'), emptyEl = $('#empty');
  function matches(card) {
    var b = BIKES[card.dataset.id] || {};
    if (state.cat !== 'tous' && b.category !== state.cat) return false;
    if (state.size && (b.size || '').split('/').indexOf(state.size) === -1) return false;
    return true;
  }
  function render(animate) {
    if (!grid) return;
    var list = cards.filter(matches);
    if (state.sort !== 'featured') {
      list.sort(function (a, b) { var d = BIKES[a.dataset.id].price - BIKES[b.dataset.id].price; return state.sort === 'asc' ? d : -d; });
    } else {
      list.sort(function (a, b) { return a.dataset.order - b.dataset.order; });
    }
    // Animation FLIP : les cartes glissent vers leur nouvelle place
    var first = new Map();
    if (animate && !reduce) cards.forEach(function (c) { if (!c.classList.contains('is-hidden')) first.set(c, c.getBoundingClientRect()); });
    cards.forEach(function (c) { c.classList.add('is-hidden'); });
    list.forEach(function (c, i) { grid.appendChild(c); if (i < shown) c.classList.remove('is-hidden'); });
    if (animate && !reduce) {
      list.slice(0, shown).forEach(function (c, i) {
        var f = first.get(c), l = c.getBoundingClientRect();
        if (f) { c.animate([{ transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.19,1,.22,1)' }); }
        else { c.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: Math.min(i, 8) * 50, easing: 'cubic-bezier(.19,1,.22,1)', fill: 'backwards' }); }
      });
    }
    var visible = Math.min(shown, list.length);
    if (countEl) countEl.textContent = list.length + (list.length > 1 ? ' vélos' : ' vélo') + ' disponible' + (list.length > 1 ? 's' : '');
    if (moreInfo) moreInfo.textContent = 'Vous avez vu ' + visible + ' vélo' + (visible > 1 ? 's' : '') + ' sur ' + list.length;
    if (moreBar) moreBar.style.width = (list.length ? visible / list.length * 100 : 0) + '%';
    if (moreBtn) moreBtn.parentElement.style.display = list.length > shown ? '' : 'none';
    if (emptyEl) emptyEl.classList.toggle('is-visible', list.length === 0);
  }
  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      state.cat = chip.dataset.cat; shown = PAGE; render(true);
    });
  });
  var sizeSel = $('#size'), sortSel = $('#sort');
  if (sizeSel) sizeSel.addEventListener('change', function () { state.size = sizeSel.value; shown = PAGE; render(true); });
  if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; render(true); });
  if (moreBtn) moreBtn.addEventListener('click', function () { shown += PAGE; render(true); });
  render(false);

  /* ---------- 9. Fiche vélo ---------- */
  var modal = $('#bike-modal'), lastFocus = null, gIndex = 0;
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  function showImage(i) {
    var imgs = $$('.gallery-main img', modal), th = $$('.thumbs button', modal);
    if (!imgs.length) return;
    gIndex = (i + imgs.length) % imgs.length;
    imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === gIndex); });
    th.forEach(function (t, k) { t.setAttribute('aria-current', String(k === gIndex)); });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function openBike(id) {
    var b = BIKES[id]; if (!b || !modal) return;
    lastFocus = document.activeElement;
    $('.gallery-main', modal).innerHTML = b.images.map(function (src, k) {
      return '<img src="' + src + '" alt="' + esc(b.title) + ', photo ' + (k + 1) + '" width="640" height="640"' + (k === 0 ? ' class="is-active"' : '') + '>';
    }).join('');
    $('.thumbs', modal).innerHTML = b.images.map(function (src, k) {
      return '<button type="button" aria-label="Photo ' + (k + 1) + '" aria-current="' + (k === 0) + '"><img src="' + src + '" alt="" width="76" height="76"></button>';
    }).join('');
    $$('.thumbs button', modal).forEach(function (t, k) { t.addEventListener('click', function () { showImage(k); }); });
    $('[data-f="brand"]', modal).textContent = b.brand ? b.brand + ' · ' + b.catLabel : b.catLabel;
    $('[data-f="title"]', modal).textContent = b.title;
    $('[data-f="price"]', modal).textContent = euro(b.price);
    var specs = [['Taille', b.size], ['Pour qui', b.height], ['Vitesses', b.speeds], ['État', b.condition], ['Marque', b.brand], ['Type', b.catLabel]].filter(function (s) { return s[1]; }).slice(0, 4);
    $('[data-f="specs"]', modal).innerHTML = specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('');
    $('[data-f="desc"]', modal).textContent = b.intro;
    $('[data-f="program"]', modal).innerHTML = (b.program || []).map(function (p) { return '<li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>' + esc(p) + '</li>'; }).join('');
    $('[data-f="details"]', modal).style.display = (b.program && b.program.length) ? '' : 'none';
    var favBtn = $('[data-f="fav"]', modal);
    favBtn.dataset.id = id; syncFavButtons();
    $('[data-f="want"]', modal).dataset.id = id;
    gIndex = 0;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    $('.modal-panel', modal).scrollTop = 0;
    lockScroll(true);
    setTimeout(function () { $('.modal-close', modal).focus(); }, 50);
    history.replaceState(null, '', '#fiche-' + id);
  }
  function closeBike() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); lockScroll(false);
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-open]').forEach(function (el) { el.addEventListener('click', function () { openBike(el.dataset.open); }); });
  if (modal) {
    $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeBike); });
    $('.gallery-nav.prev', modal).addEventListener('click', function () { showImage(gIndex - 1); });
    $('.gallery-nav.next', modal).addEventListener('click', function () { showImage(gIndex + 1); });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeBike();
      if (e.key === 'ArrowRight') showImage(gIndex + 1);
      if (e.key === 'ArrowLeft') showImage(gIndex - 1);
      trapFocus(modal, e);
    });
    var sx = null, gm = $('.gallery-main', modal);
    gm.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    gm.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) showImage(gIndex + (dx < 0 ? 1 : -1)); sx = null; });
    // Lien direct vers une fiche : keloar.com/#fiche-identifiant
    if (location.hash.indexOf('#fiche-') === 0) introDone.then(function () { openBike(decodeURIComponent(location.hash.slice(7))); });
  }

  /* ---------- 10. Ma sélection ---------- */
  var KEY = 'keloar-selection';
  var sel = []; try { sel = JSON.parse(store.get(KEY) || '[]').filter(function (id) { return BIKES[id]; }); } catch (e) { sel = []; }
  var drawer = $('#drawer'), badge = $('#sel-count');
  function saveSel() { store.set(KEY, JSON.stringify(sel)); }
  function syncFavButtons() {
    $$('.fav, [data-f="fav"]').forEach(function (b) {
      var on = sel.indexOf(b.dataset.id) !== -1;
      b.setAttribute('aria-pressed', String(on));
      var label = b.querySelector('.fav-label');
      if (label) label.textContent = on ? 'Sélectionné' : 'Ma sélection';
      if (b.classList.contains('fav')) b.setAttribute('aria-label', (on ? 'Retirer de' : 'Ajouter à') + ' ma sélection : ' + (BIKES[b.dataset.id] || {}).title);
    });
    if (badge) { badge.textContent = sel.length; badge.classList.toggle('has-items', sel.length > 0); }
    renderDrawer(); renderChosen();
  }
  function toggleSel(id, btn) {
    var i = sel.indexOf(id);
    if (i === -1) sel.push(id); else sel.splice(i, 1);
    saveSel(); syncFavButtons();
    if (btn && !reduce) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    if (badge && !reduce) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }
  }
  function renderDrawer() {
    if (!drawer) return;
    var list = $('.drawer-list', drawer), total = 0;
    if (!sel.length) { list.innerHTML = '<p class="drawer-empty">Votre sélection est vide.<br>Touchez le cœur d’un vélo pour l’y ajouter.</p>'; }
    else {
      list.innerHTML = sel.map(function (id) {
        var b = BIKES[id]; total += b.price;
        return '<div class="drawer-item"><img src="' + b.images[0] + '" alt="" width="76" height="76"><div><b>' + esc(b.title) + '</b><span>' + (b.size ? 'Taille ' + b.size + ' · ' : '') + euro(b.price) + '</span></div>' +
          '<button class="remove" type="button" data-remove="' + id + '" aria-label="Retirer ' + esc(b.title) + '"><svg class="icon icon-sm" aria-hidden="true"><use href="#i-x"/></svg></button></div>';
      }).join('');
      $$('[data-remove]', list).forEach(function (b) { b.addEventListener('click', function () { toggleSel(b.dataset.remove); }); });
    }
    $('.drawer-total b', drawer).textContent = euro(total);
    $('.drawer-foot', drawer).style.display = sel.length ? '' : 'none';
  }
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', String(!open)); lockScroll(open);
    if (open) setTimeout(function () { $('.drawer-head .icon-btn', drawer).focus(); }, 50);
  }
  $$('.fav').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); toggleSel(b.dataset.id, b); }); });
  var modalFav = modal ? $('[data-f="fav"]', modal) : null;
  if (modalFav) modalFav.addEventListener('click', function () { toggleSel(modalFav.dataset.id, modalFav); });
  $$('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', function () { setDrawer(true); }); });
  if (drawer) {
    $$('[data-drawer-close]', drawer).forEach(function (b) { b.addEventListener('click', function () { setDrawer(false); }); });
    drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); trapFocus(drawer, e); });
    $('[data-ask-selection]', drawer).addEventListener('click', function () { setDrawer(false); goToForm(); });
  }

  /* ---------- 11. Curseur & boutons magnétiques ---------- */
  if (finePointer && !reduce) {
    var cursor = document.createElement('div'); cursor.className = 'cursor'; cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    var mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; cursor.classList.add('is-visible'); }, { passive: true });
    document.addEventListener('mouseleave', function () { cursor.classList.remove('is-visible'); });
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      var view = t.closest && t.closest('.card-media');
      var hover = t.closest && t.closest('a, button, select, input, textarea, label, summary');
      cursor.classList.toggle('is-view', !!view);
      cursor.textContent = view ? 'Voir' : '';
      cursor.classList.toggle('is-hover', !view && !!hover);
    });
    (function loop() {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      requestAnimationFrame(loop);
    })();
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var b = el.getBoundingClientRect();
        el.style.transform = 'translate(' + (e.clientX - b.left - b.width / 2) * 0.22 + 'px,' + (e.clientY - b.top - b.height / 2) * 0.3 + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform .8s cubic-bezier(.19,1,.22,1)'; el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 800);
      });
    });
  }

  /* ---------- 12. Compteurs, FAQ ---------- */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseInt(el.dataset.count, 10), t0 = null;
        (function tick(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1800, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(tick); })(performance.now());
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    introDone.then(function () { counters.forEach(function (el) { el.textContent = '0'; co.observe(el); }); });
  }
  $$('.faq-question').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item'), open = !item.classList.contains('is-open');
      $$('.faq-item.is-open').forEach(function (o) { o.classList.remove('is-open'); $('.faq-question', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- 13. Formulaire de demande ---------- */
  var form = $('#bike-form'), veloField = $('#velos'), chosen = $('#chosen');
  function renderChosen() {
    if (!chosen) return;
    chosen.innerHTML = sel.map(function (id) { return '<span>' + esc(BIKES[id].title) + (BIKES[id].size ? ' (' + BIKES[id].size + ')' : '') + '</span>'; }).join('');
    if (veloField) veloField.value = sel.map(function (id) { var b = BIKES[id]; return b.title + (b.size ? ' — taille ' + b.size : '') + ' — ' + b.price + ' €'; }).join('\n');
  }
  function goToForm() {
    var c = $('#contact'); if (!c) return;
    c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(function () { var n = $('#nom'); if (n) n.focus({ preventScroll: true }); }, 900);
  }
  if (modal) $('[data-f="want"]', modal).addEventListener('click', function () {
    var id = this.dataset.id;
    if (sel.indexOf(id) === -1) { sel.push(id); saveSel(); syncFavButtons(); }
    closeBike(); goToForm();
  });
  syncFavButtons();
  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRe = /^(?:\+|00)?[0-9\s.\-()]{9,20}$/;
    var fields = $$('input:not([type="hidden"]):not([name="_honey"]), textarea', form);
    function validate(input) {
      var wrap = input.closest('.field') || input.closest('.consent');
      var v = input.type === 'checkbox' ? input.checked : input.value.trim(), ok = true;
      if (input.required && !v) ok = false;
      else if (input.type === 'email' && v && !emailRe.test(v)) ok = false;
      else if (input.dataset.validate === 'phone' && v && !phoneRe.test(v)) ok = false;
      if (wrap) wrap.classList.toggle('has-error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    }
    fields.forEach(function (input) {
      input.addEventListener('blur', function () { if (input.value || input.type === 'checkbox') validate(input); });
      ['input', 'change'].forEach(function (ev) { input.addEventListener(ev, function () { if (input.getAttribute('aria-invalid') === 'true') validate(input); }); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null; fields.forEach(function (i) { if (!validate(i) && !bad) bad = i; });
      if (bad) { bad.focus(); return; }
      if ($('[name="_honey"]', form).value) return;
      var btn = $('button[type="submit"]', form), label = $('.btn-label', btn);
      btn.disabled = true; if (label) label.textContent = 'Envoi en cours…';
      var done = function () { form.hidden = true; var ok = $('#form-success'); ok.classList.add('is-visible'); ok.focus(); };
      var fail = function () { btn.disabled = false; if (label) label.textContent = 'Envoyer ma demande'; alert('Désolé, l’envoi a échoué. Réessayez ou écrivez-nous à info@keloar.com.'); };
      var endpoint = form.dataset.endpoint;
      if (!endpoint) { setTimeout(done, 600); return; }
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return {}; }); })
        .then(function (d) { if (d && String(d.success) === 'false') throw new Error(d.message); done(); })
        .catch(fail);
    });
  }
})();
