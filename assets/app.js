(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mm = function (q) { try { return window.matchMedia ? window.matchMedia(q) : { matches: false }; } catch (e) { return { matches: false }; } };
  var reduced = mm('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var I = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2Z"/>',
    'piggy-bank': '<path d="M18 11a5 5 0 0 0-4-4.9V5a2 2 0 0 0-4 0v1.1A6 6 0 0 0 5 12v3l-2 1.5V18h3l1 3h3l.5-2h3l.5 2h3l1-3h1v-5"/><circle cx="15" cy="12" r="1"/>',
    'trending-up': '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    sunset: '<path d="M12 3v6M5.6 10.6 4.2 9.2M18.4 10.6l1.4-1.4M2 17h20M6 17a6 6 0 0 1 12 0"/><path d="M4 21h16"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16.5 5.2a3.5 3.5 0 0 1 0 5.6M18 14.4a6.5 6.5 0 0 1 3.5 5.6"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18"/><path d="M12 9S9.5 3 7 5s5 4 5 4ZM12 9s2.5-6 5-4-5 4-5 4Z"/>',
    receipt: '<path d="M5 3v18l2-1.5L9 21l2-1.5L13 21l2-1.5L17 21l2-1.5V3H5Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    'file-text': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h5"/>',
    'bar-chart-3': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M8 17V9M13 17V6M18 17v-5"/>',
    'layout-grid': '<rect x="3" y="3" width="8" height="8" rx="1.6"/><rect x="13" y="3" width="8" height="8" rx="1.6"/><rect x="3" y="13" width="8" height="8" rx="1.6"/><rect x="13" y="13" width="8" height="8" rx="1.6"/>',
    scale: '<path d="M12 3v18M6 7h12"/><path d="M6 7 3 14h6L6 7ZM18 7l-3 7h6l-3-7Z"/><path d="M8 21h8"/>',
    'heart-handshake': '<path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.3a5 5 0 0 0 0-7.1Z"/><path d="m12 14-2-2 2-2 2 2"/>',
    'shield-check': '<path d="M12 2 4 5.5v6c0 5 3.4 9.5 8 10.5 4.6-1 8-5.5 8-10.5v-6L12 2Z"/><path d="m9 12 2 2 4-4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'phone-call': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/><path d="M15 3a6 6 0 0 1 6 6"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2.4"/><path d="M9.5 9.5h5v5h-5z"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    article: '<path d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V4Z"/><path d="M18 8h2v10a2 2 0 0 1-2 2"/><path d="M8 8h6M8 12h6M8 16h4"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>'
  };
  function icon(n) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || I.compass) + '</svg>';
  }

  /* ================= content ================= */





  /* הקישורים בתפריט השירותים ובפוטר נבנים בצד השרת ומצביעים לעמודים אמיתיים.
     הקוד שדרס אותם בכפתורים שמגלגלים לעוגנים שאינם קיימים הוסר. */

  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();
  /* תאריך ההצהרה קבוע ב-HTML. תאריך שמתעדכן בכל ביקור אינו הצהרה אלא שעון */

  /* hero network */
  (function () {
    var svg = $('#net'); if (!svg) return;
    var W = 1200, H = 700, pts = [], n = 26, ns = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H });
    var frag = document.createDocumentFragment();
    pts.forEach(function (p, i) {
      pts.slice(i + 1).forEach(function (q) {
        var d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d > 260) return;
        var l = document.createElementNS(ns, 'line');
        l.setAttribute('x1', p.x.toFixed(1)); l.setAttribute('y1', p.y.toFixed(1));
        l.setAttribute('x2', q.x.toFixed(1)); l.setAttribute('y2', q.y.toFixed(1));
        l.setAttribute('opacity', (1 - d / 260).toFixed(2));
        frag.appendChild(l);
      });
    });
    pts.forEach(function (p, i) {
      var c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
      c.setAttribute('r', (1.8 + Math.random() * 2.4).toFixed(1));
      if (i % 4 === 0) { c.setAttribute('class', 'pulse'); c.style.transformOrigin = p.x + 'px ' + p.y + 'px'; c.style.animationDelay = (i * 0.18) + 's'; }
      frag.appendChild(c);
    });
    svg.appendChild(frag);
  })();

  /* ================= viz counters (replay on scroll-in) ================= */
  function animateCount(el) {
    var target = parseFloat(el.dataset.count);
    var asM = el.dataset.fmt === 'm';
    var render = function (v) {
      el.textContent = asM ? '₪' + (v / 1e6).toFixed(1) + 'M'
                           : '₪' + Math.round(v).toLocaleString('en-US');
    };
    if (reduced) return render(target);
    var t0 = null, dur = 1400;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      render(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  (function () {
    var nodes = $$('[data-count]');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) { nodes.forEach(animateCount); return; }
    var co = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) animateCount(e.target);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (n) { co.observe(n); });
  })();

  /* ============ service list: expand one at a time, play its stage ============ */
  var stages = $$('[data-stage]');
  function refreshStages() {
    stages.forEach(function (s) {
      var item = s.closest('.sl__item');
      var open = !item || item.dataset.open === 'true';
      var r = s.getBoundingClientRect();
      var onScreen = r.bottom > 0 && r.top < (window.innerHeight || 0) + 120;
      s.classList.toggle('is-live', open && onScreen);
    });
  }
  (function () {
    var heads = $$('.sl__head');
    if (heads.length) {
      heads.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = btn.closest('.sl__item');
          var isOpen = item.dataset.open === 'true';
          $$('.sl__item').forEach(function (o) {
            o.dataset.open = 'false';
            var b = o.querySelector('.sl__head');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) { item.dataset.open = 'true'; btn.setAttribute('aria-expanded', 'true'); }
          setTimeout(refreshStages, 60);
          setTimeout(refreshStages, 650);
        });
      });
    }
    if (!stages.length) return;
    refreshStages();
    window.addEventListener('load', refreshStages);
    setTimeout(refreshStages, 300);
    var tick = null;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = setTimeout(function () { tick = null; refreshStages(); }, 180);
    }, { passive: true });
    window.addEventListener('resize', refreshStages, { passive: true });
  })();

  /* ====== footer groups: collapsed on phones, always open on desktop ====== */
  (function () {
    var groups = $$('.fg');
    if (!groups.length) return;
    var wide = window.matchMedia ? window.matchMedia('(min-width:760px)') : null;
    function sync() {
      var isWide = wide ? wide.matches : true;
      groups.forEach(function (g) {
        var s = g.querySelector('.fg__s');
        if (isWide) { g.open = true; if (s) s.style.pointerEvents = 'none'; }
        else if (s) { s.style.pointerEvents = ''; }
      });
    }
    sync();
    if (wide && wide.addEventListener) wide.addEventListener('change', sync);
  })();

  /* ================= audience segment tabs ================= */
  (function () {
    var tabs = $$('.seg__tab');
    if (!tabs.length) return;
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x, k) { x.setAttribute('aria-selected', String(k === i)); });
        $$('.seg__panel').forEach(function (p, k) { p.hidden = k !== i; });
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = (i + d + tabs.length) % tabs.length;
        tabs[n].click(); tabs[n].focus();
      });
    });
  })();

  /* ================= homepage FAQ ================= */
  (function () {
    var btns = $$('.faq__b');
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.closest('.faq__i');
        var open = item.dataset.open === 'true';
        $$('.faq__i').forEach(function (o) {
          o.dataset.open = 'false';
          var ob = o.querySelector('.faq__b');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        if (!open) { item.dataset.open = 'true'; b.setAttribute('aria-expanded', 'true'); }
      });
    });
  })();

  /* ================= accordion ================= */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.acc__btn'); if (!b) return;
    b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
  });

  /* ================= nav submenu ================= */
  /* יש יותר מתפריט נפתח אחד, ולכן עוברים על כולם ולא רק על הראשון */
  var subs = $$('.has-sub');
  function closeSubs(except) {
    subs.forEach(function (li) {
      if (li === except) return;
      li.dataset.open = 'false';
      var b = li.querySelector('.menu__toggle');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  subs.forEach(function (li) {
    var btn = li.querySelector('.menu__toggle');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = li.dataset.open === 'true';
      closeSubs(li);
      li.dataset.open = String(!open);
      btn.setAttribute('aria-expanded', String(!open));
    });
    li.addEventListener('mouseenter', function () {
      closeSubs(li);
      li.dataset.open = 'true'; btn.setAttribute('aria-expanded', 'true');
    });
    li.addEventListener('mouseleave', function () { closeSubs(null); });
  });
  if (subs.length) {
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.has-sub')) closeSubs(null);
    });
  }

  /* ================= drawer ================= */
  var drawer = $('#drawer'), burger = $('#burger'), drawerFocus = null;
  if (!drawer || !burger) { drawer = document.createElement('div'); burger = document.createElement('button'); }
  function openDrawer() {
    drawerFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.removeAttribute('inert');
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'סגירת תפריט');
    document.body.style.overflow = 'hidden';
    var f = drawer.querySelector('a'); if (f) f.focus();
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('inert', '');
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'פתיחת תפריט');
    document.body.style.overflow = '';
    if (drawerFocus && drawerFocus.focus) drawerFocus.focus();
  }
  burger.addEventListener('click', function () {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled])', drawer);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ================= accessibility ================= */
  var A11Y_KEYS = ['contrast', 'mono', 'links', 'readable', 'nomotion'];
  var a11yBtn = $('#a11y-btn'), a11yPanel = $('#a11y-panel'), a11yStmt = $('#a11y-statement');
  var SIZES = [90, 100, 112, 125, 140], sizeIdx = 1;

  function applySize() { document.documentElement.style.setProperty('--fs', SIZES[sizeIdx] + '%'); store.set('a11y-size', String(sizeIdx)); }
  function toggleMode(k, on) {
    document.documentElement.classList.toggle('a11y-' + k, on);
    var b = $('[data-a11y="' + k + '"]');
    if (b) b.setAttribute('aria-pressed', String(on));
    on ? store.set('a11y-' + k, '1') : store.del('a11y-' + k);
  }
  A11Y_KEYS.forEach(function (k) { if (store.get('a11y-' + k)) toggleMode(k, true); });
  var savedSize = store.get('a11y-size');
  if (savedSize !== null && SIZES[+savedSize]) { sizeIdx = +savedSize; applySize(); }

  $$('[data-a11y]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.a11y;
      toggleMode(k, b.getAttribute('aria-pressed') !== 'true');
    });
  });
  $('#a11y-bigger').addEventListener('click', function () { sizeIdx = Math.min(SIZES.length - 1, sizeIdx + 1); applySize(); });
  $('#a11y-smaller').addEventListener('click', function () { sizeIdx = Math.max(0, sizeIdx - 1); applySize(); });
  $('#a11y-reset-size').addEventListener('click', function () { sizeIdx = 1; applySize(); });
  $('#a11y-reset').addEventListener('click', function () {
    A11Y_KEYS.forEach(function (k) { toggleMode(k, false); });
    sizeIdx = 1; applySize();
  });

  function openA11y(panel) {
    [a11yPanel, a11yStmt].forEach(function (p) { p.classList.remove('is-open'); });
    panel.classList.add('is-open');
    a11yBtn.setAttribute('aria-expanded', 'true');
    var f = panel.querySelector('button,a'); if (f) f.focus();
  }
  function closeA11y() {
    [a11yPanel, a11yStmt].forEach(function (p) { p.classList.remove('is-open'); });
    a11yBtn.setAttribute('aria-expanded', 'false');
  }
  a11yBtn.addEventListener('click', function () {
    a11yPanel.classList.contains('is-open') || a11yStmt.classList.contains('is-open') ? closeA11y() : openA11y(a11yPanel);
  });
  $$('[data-a11y-statement]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openA11y(a11yStmt); });
  });
  $$('[data-a11y-statement-close]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); closeA11y(); a11yBtn.focus(); });
  });
  $$('[data-a11y-open]').forEach(function (b) {
    b.addEventListener('click', function () { openA11y(a11yStmt); });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('#a11y-panel,#a11y-statement,#a11y-btn,[data-a11y-open]')) return;
    closeA11y();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (a11yPanel.classList.contains('is-open') || a11yStmt.classList.contains('is-open')) { closeA11y(); a11yBtn.focus(); return; }
    if (drawer.classList.contains('is-open')) { closeDrawer(); return; }
    closeSubs(null);
  });

  /* ================= scroll state ================= */
  var nav = $('#nav');
  var sections = ['hero', 'about', 'services', 'values', 'calculators', 'articles'];
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('is-stuck', y > 20);
    document.body.classList.toggle('scrolled', y > 40);
    var cur = '';
    for (var i = 0; i < sections.length; i++) {
      var el = document.getElementById(sections[i]);
      if (el && el.getBoundingClientRect().top <= 150) cur = sections[i];
    }
    $$('.menu a[href^="#"]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ================= reveal ================= */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  // רשת ביטחון: גם אם משהו למעלה נכשל, התוכן לא יישאר מוסתר
  setTimeout(function () {
    try {
      document.querySelectorAll('.rise,.pop,.wipe').forEach(function (n) {
        n.classList.add('in');
      });
    } catch (e) {}
  }, 2600);

  function observeAll() {
    var els = $$('.rise, .pop, .wipe');
    if (!io) { els.forEach(function (n) { n.classList.add('in'); }); return; }
    els.forEach(function (n) { if (!n.classList.contains('in')) io.observe(n); });
    els.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.top < innerHeight * 0.94 && r.bottom > 0) n.classList.add('in');
    });
  }

  /* ================= calculators ================= */
  var fmt = function (n) { return '₪' + Math.round(n).toLocaleString('en-US'); };
  var hasCalc = !!$('#calc-tabs');
  /* סדר הלשוניות. id = מזהה הפאנל בקובץ, הסדר כאן הוא הסדר שעל המסך */
  var CALCS = [
    { id: 0, tab: 'צבירה וקצבה צפויה', title: ['צבירה', 'וקצבה צפויה'] },
    { id: 3, tab: 'תחזית וסכום יעד', title: ['תחזית', 'וסכום יעד'] },
    { id: 1, tab: 'משיכת אנונה', title: ['משיכת', 'אנונה'] }
  ].filter(function (c) { return !!document.getElementById('calc-' + c.id); });
  if (hasCalc) $('#calc-tabs').innerHTML = CALCS.map(function (c, i) {
    return '<button type="button" role="tab" id="tab-' + c.id + '" aria-controls="calc-' + c.id +
      '" aria-selected="' + (i === 0) + '">' + c.tab + '</button>';
  }).join('');
  /* בטעינה הפאנל המוצג חייב להיות זה שהלשונית מסמנת */
  if (CALCS.length) {
    CALCS.forEach(function (c, i) {
      var el = document.getElementById('calc-' + c.id);
      if (el) { el.hidden = i !== 0; if (i !== 0) el.setAttribute('inert', ''); else el.removeAttribute('inert'); }
    });
    if ($('#calc-title')) {
      $('#calc-title').innerHTML = CALCS[0].title[0] + '<b class="gold-text">' + CALCS[0].title[1] + '</b>';
    }
  }
  if (hasCalc) $('#calc-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button[role=tab]'); if (!b) return;
    var id = +b.id.split('-')[1];
    $$('#calc-tabs button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    CALCS.forEach(function (c) {
      var el = $('#calc-' + c.id);
      el.hidden = c.id !== id;
      if (c.id === id) el.removeAttribute('inert'); else el.setAttribute('inert', '');
    });
    var cur = CALCS.filter(function (c) { return c.id === id; })[0];
    if (cur) $('#calc-title').innerHTML = cur.title[0] + '<b class="gold-text">' + cur.title[1] + '</b>';
    observeAll();
  });

  /* ---- שדה מספרי לצד כל מחוון ----
     מחוון לבדו אינו מאפשר להזין סכום מדויק, ובמסך מגע הוא כמעט בלתי אפשרי. */
  function attachNumbers() {
    $$('.calc input[type=range]').forEach(function (r) {
      if (r.dataset.numPaired) return;
      r.dataset.numPaired = '1';
      var n = document.createElement('input');
      n.type = 'number';
      n.className = 'field__num';
      n.min = r.min; n.max = r.max; n.step = r.step; n.value = r.value;
      n.setAttribute('aria-label', 'הזנת ערך מדויק');
      var lbl = r.closest('.field') ? r.closest('.field').querySelector('label') : null;
      if (lbl && lbl.htmlFor) n.setAttribute('aria-describedby', lbl.htmlFor + '-lbl');
      r.insertAdjacentElement('afterend', n);
      r.addEventListener('input', function () { n.value = r.value; });
      n.addEventListener('input', function () {
        var v = parseFloat(n.value);
        if (isNaN(v)) return;
        v = Math.min(+r.max, Math.max(+r.min, v));
        r.value = v;
        r.dispatchEvent(new Event('input', { bubbles: true }));
      });
      n.addEventListener('blur', function () { n.value = r.value; });
    });
  }

  var A = { age: $('#c-age'), ret: $('#c-ret'), amt: $('#c-amt'), mon: $('#c-mon'),
            rate: $('#c-rate'), coef: $('#c-coef') };
  /* מקדם המרה לקצבה. ברירת מחדל מקורבת לפי גיל הפרישה בלבד.
     המקדם המדויק מופיע בדוח השנתי ובאתר הגוף המנהל, והוא משתנה
     בין גוף לגוף ולפי שנת לידה, מין ומסלול. לכן אפשר להזין אותו ידנית. */
  function defaultCoef(ret) {
    if (ret <= 60) return 222;
    if (ret >= 75) return 172;
    var pts = { 60: 222, 62: 213, 64: 205, 67: 195, 70: 186, 72: 180, 75: 172 };
    var keys = [60, 62, 64, 67, 70, 72, 75], i;
    for (i = 0; i < keys.length - 1; i++) {
      if (ret >= keys[i] && ret <= keys[i + 1]) {
        var a = keys[i], b = keys[i + 1];
        return Math.round(pts[a] + (pts[b] - pts[a]) * ((ret - a) / (b - a)));
      }
    }
    return 195;
  }
  var coefTouched = false;
  if (A.coef) A.coef.addEventListener('input', function () { coefTouched = true; });
  function runA() {
    var age = +A.age.value, ret = +A.ret.value, amount = +A.amt.value, monthly = +A.mon.value, rate = +A.rate.value;
    if (ret <= age) { ret = Math.min(75, age + 1); A.ret.value = ret; }
    $('#o-age').textContent = age; $('#o-ret').textContent = ret; $('#o-ret2').textContent = ret;
    $('#o-amt').textContent = fmt(amount); $('#o-mon').textContent = fmt(monthly);
    $('#o-rate').textContent = rate.toFixed(1) + '%';
    if (A.coef && !coefTouched) A.coef.value = defaultCoef(ret);
    var coef = A.coef ? +A.coef.value : 200;
    if ($('#o-coef')) $('#o-coef').textContent = coef;
    /* הפקדות בתחילת כל חודש, לא הפקדה שנתית אחת בסוף שנה */
    var r = rate / 100, n = Math.max(1, ret - age);
    var rm = Math.pow(1 + r, 1 / 12) - 1;
    var N = n * 12;
    var gf = Math.pow(1 + rm, N);
    var annuityFactor = Math.abs(rm) < 1e-12 ? N : ((gf - 1) / rm) * (1 + rm);
    var lump = amount * gf;
    var pmt = monthly * annuityFactor;
    var total = lump + pmt, deposited = amount + monthly * N;
    var growth = total - deposited, pension = total / coef;
    var depShare = total > 0 ? Math.round((deposited / total) * 100) : 50;
    $('#o-total').textContent = fmt(total);
    $('#o-dep').textContent = fmt(deposited);
    $('#o-growth').textContent = (growth < 0 ? '־' : '') + fmt(Math.abs(growth));
    $('#o-pension').textContent = fmt(pension);
    var dn = $('#donut');
    dn.style.setProperty('--share', depShare + '%');
    dn.setAttribute('aria-label', 'הפקדות ' + depShare + '% מול רווח מצטבר ' + (100 - depShare) + '%');
    var sh = $('#o-share');
    if (sh) sh.textContent = (100 - depShare) + '%';
  }

  var W = { tot: $('#w-tot'), mon: $('#w-mon'), rate: $('#w-rate'), fee: $('#w-fee'), infl: $('#w-infl') };
  function runW() {
    var wdTotal = +W.tot.value, wdMonthly = +W.mon.value, wdRate = +W.rate.value, wdFee = +W.fee.value, wdInfl = +W.infl.value;
    $('#o-wtot').textContent = fmt(wdTotal); $('#o-wmon').textContent = fmt(wdMonthly);
    $('#o-wrate').textContent = wdRate.toFixed(2) + '%'; $('#o-wfee').textContent = wdFee.toFixed(2) + '%';
    $('#o-winfl').textContent = wdInfl.toFixed(1) + '%';
    var grossAnnual = wdRate / 100, feeAnnual = wdFee / 100, inflAnnual = wdInfl / 100, taxRate = 0.25;
    var netMonthlyReturn = Math.pow((1 + grossAnnual) * (1 - feeAnnual), 1 / 12) - 1;
    var monthlyInfl = Math.pow(1 + inflAnnual, 1 / 12) - 1;
    var bal = wdTotal, principalReal = wdTotal, months = 0, totalTax = 0, totalNet = 0;
    var LIMIT = 2400; /* גבול חישוב של 200 שנה, מדווח למשתמש אם הגענו אליו */
    for (var m = 0; m < LIMIT; m++) {
      var D = bal * (1 + netMonthlyReturn);
      if (D <= 0.5) break;
      var withdrawal = Math.min(wdMonthly, D);
      principalReal = principalReal * (1 + monthlyInfl);
      var gain = Math.max(0, D - principalReal);
      var tax = withdrawal * gain / D * taxRate;
      totalTax += tax; totalNet += (withdrawal - tax);
      principalReal = principalReal * (1 - withdrawal / D);
      bal = D - withdrawal; months++;
    }
    $('#o-wyears').textContent = months >= LIMIT
      ? 'מעבר לגבול החישוב, 200 שנה'
      : (months / 12).toFixed(1) + ' שנים';
    $('#o-wnet').textContent = fmt(months > 0 ? totalNet / months : 0);
    $('#o-wtax').textContent = fmt(totalTax);
  }

  var D2 = $('#d-amt') ? { amt: $('#d-amt'), yrs: $('#d-yrs'), rate: $('#d-rate'), fee: $('#d-fee'), infl: $('#d-infl') } : null;
  function runD() {
    if (!D2) return;
    var dpAmount = +D2.amt.value, years = +D2.yrs.value, dpRate = +D2.rate.value, dpFee = +D2.fee.value, dpInfl = +D2.infl.value;
    $('#o-damt').textContent = fmt(dpAmount); $('#o-dyrs').textContent = years; $('#o-dyrs2').textContent = years;
    $('#o-drate').textContent = dpRate.toFixed(2) + '%'; $('#o-dfee').textContent = dpFee.toFixed(2) + '%';
    $('#o-dinfl').textContent = dpInfl.toFixed(1) + '%';
    var grossAnnual = dpRate / 100, fee = dpFee / 100, infl = dpInfl / 100;
    var deposit = dpAmount * Math.pow(1 + grossAnnual * (1 - 0.15), years);
    var policyNetRate = (1 + grossAnnual) / (1 + fee) - 1;
    var grossPolicy = dpAmount * Math.pow(1 + policyNetRate, years);
    var indexedPrincipal = dpAmount * Math.pow(1 + infl, years);
    var realGain = Math.max(0, grossPolicy - indexedPrincipal);
    var policy = grossPolicy - realGain * 0.25;
    var diff = policy - deposit;
    var diffPct = deposit > 0 ? (diff / deposit) * 100 : 0;
    var maxVal = Math.max(deposit, policy, 1);
    $('#o-dep-v').textContent = fmt(deposit);
    $('#o-pol-v').textContent = fmt(policy);
    $('#bar-dep').style.width = (deposit / maxVal * 100).toFixed(1) + '%';
    $('#bar-pol').style.width = (policy / maxVal * 100).toFixed(1) + '%';
    $('#o-dwin').textContent = diff >= 0 ? 'היתרון לפוליסה' : 'היתרון לפיקדון';
    var el = $('#o-ddiff');
    el.textContent = fmt(Math.abs(diff)) + ' (' + Math.abs(diffPct).toFixed(1) + '%)';
    el.style.color = diff >= 0 ? '#9EE6BB' : '#F1C98B';
  }

  /* ---- tab 3: forecast / required deposit ---- */
  var F = { years: $('#f-years'), mon: $('#f-mon'), lump: $('#f-lump'),
            target: $('#f-target'), lump2: $('#f-lump2'),
            rate: $('#f-rate'), feed: $('#f-feed'), feea: $('#f-feea') };
  var fMode = 'fc';
  function runF() {
    var years = +F.years.value, rate = +F.rate.value, feeDep = +F.feed.value / 100, feeAcc = +F.feea.value / 100;
    $('#o-fyears').textContent = years + (years === 1 ? ' שנה' : ' שנים');
    $('#o-frate').textContent = rate.toFixed(2) + '%';
    $('#o-ffeed').textContent = (feeDep * 100).toFixed(2) + '%';
    $('#o-ffeea').textContent = (feeAcc * 100).toFixed(2) + '%';
    $('#o-fmon').textContent = fmt(+F.mon.value);
    $('#o-flump').textContent = fmt(+F.lump.value);
    $('#o-ftarget').textContent = fmt(+F.target.value);
    $('#o-flump2').textContent = fmt(+F.lump2.value);

    // monthly gross rate less 1/12 of the annual accumulation fee, deposits at the start of each month
    var rm = Math.pow(1 + rate / 100, 1 / 12) - 1 - feeAcc / 12;
    var N = years * 12;
    var growth = Math.pow(1 + rm, N);
    var annuity = Math.abs(rm) < 1e-12 ? N : ((growth - 1) / rm) * (1 + rm);

    if (fMode === 'fc') {
      var lump = +F.lump.value, mon = +F.mon.value;
      var net = mon * (1 - feeDep);
      var total = lump * growth + net * annuity;
      var deposited = lump + mon * N;
      $('#o-ftotal').textContent = fmt(total);
      $('#o-fdep').textContent = fmt(deposited);
      var fg = total - deposited;
      $('#o-fgain').textContent = (fg < 0 ? '־' : '') + fmt(Math.abs(fg));
      $('#o-fnote').textContent = 'עבור הפקדה חודשית של ' + fmt(mon) + ' והפקדה חד פעמית של ' +
        fmt(lump) + ', בתקופה של ' + years + ' שנים עם תשואה ברוטו של ' + rate.toFixed(2) + '%.';
    } else {
      var target = +F.target.value, lump2 = +F.lump2.value;
      var fromLump = lump2 * growth;
      var need = 0;
      if (target > fromLump && annuity > 0 && (1 - feeDep) > 0) {
        need = (target - fromLump) / (annuity * (1 - feeDep));
      }
      var dep2 = lump2 + need * N;
      /* כשההפקדה החד פעמית לבדה עוברת את היעד, הערך העתידי גדול מהיעד */
      var actual = fromLump + need * (1 - feeDep) * annuity;
      $('#o-fneed').textContent = fmt(need);
      $('#o-ftotal2').textContent = fmt(actual);
      $('#o-fdep').textContent = fmt(dep2);
      var fgain = actual - dep2;
      $('#o-fgain').textContent = (fgain < 0 ? '־' : '') + fmt(Math.abs(fgain));
      $('#o-fnote').textContent = need > 0
        ? 'כדי להגיע ל‑' + fmt(target) + ' בעוד ' + years + ' שנים, בהינתן הפקדה חד פעמית של ' + fmt(lump2) + '.'
        : 'ההפקדה החד פעמית לבדה כבר מגיעה ליעד בתקופה שנבחרה.';
    }
  }
  function setFMode(m) {
    fMode = m;
    $$('[data-mode]').forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.mode === m)); });
    $$('[data-mode-fc]').forEach(function (el) { el.hidden = m !== 'fc'; });
    $$('[data-mode-tg]').forEach(function (el) { el.hidden = m !== 'tg'; });
    $$('[data-out-fc]').forEach(function (el) { el.hidden = m !== 'fc'; });
    $$('[data-out-tg]').forEach(function (el) { el.hidden = m !== 'tg'; });
    runF();
  }
  if (hasCalc) $$('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () { setFMode(b.dataset.mode); });
  });

  if (hasCalc) {
    Object.keys(A).forEach(function (k) { if (A[k]) A[k].addEventListener('input', runA); });
    Object.keys(W).forEach(function (k) { if (W[k]) W[k].addEventListener('input', runW); });
    if (D2) Object.keys(D2).forEach(function (k) { if (D2[k]) D2[k].addEventListener('input', runD); });
    Object.keys(F).forEach(function (k) { if (F[k]) F[k].addEventListener('input', runF); });
    runA(); runW(); runD(); runF();
  }
  attachNumbers();


  /* ================= personal area (placeholder until the portal URL is wired) ================= */
  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  toast.textContent = 'האזור האישי בהקמה, הקישור יעודכן בקרוב';
  document.body.appendChild(toast);
  var toastTimer = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-portal]'); if (!b) return;
    // once the portal exists, replace href="#" with the real URL and this handler stops firing
    if (b.getAttribute('href') && b.getAttribute('href') !== '#') return;
    e.preventDefault();
    closeDrawer();
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3200);
  });

  /* ================= קוקיז ואנליטיקס =================
     הסקריפט של גוגל נטען רק אחרי הסכמה מפורשת. בלי הסכמה
     לא נטען דבר ולא נשמר שום מזהה. */
  var GA_ID = 'G-QM3S08QS78';
  var CK = 'rh-consent';

  function loadGA() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(sc);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function clearGA() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0 || n === '_gid') {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + location.hostname;
      }
    });
  }

  (function cookieBar() {
    var bar = document.getElementById('ck-bar');
    var saved = store.get(CK);
    if (saved === 'yes') { loadGA(); }
    if (!saved && bar) { setTimeout(function () { bar.classList.add('is-on'); }, 900); }
    if (!bar) return;

    function decide(v) {
      store.set(CK, v);
      bar.classList.remove('is-on');
      if (v === 'yes') loadGA(); else clearGA();
    }
    var yes = bar.querySelector('[data-ck="yes"]');
    var no = bar.querySelector('[data-ck="no"]');
    if (yes) yes.addEventListener('click', function () { decide('yes'); });
    if (no) no.addEventListener('click', function () { decide('no'); });

    // קישור בפוטר שמאפשר לשנות את הבחירה בכל רגע
    document.querySelectorAll('[data-ck-reopen]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        bar.classList.add('is-on');
      });
    });
  })();

  /* ================= boot ================= */
  observeAll(); onScroll();
  window.addEventListener('load', observeAll);
  setTimeout(observeAll, 400);

  /* ================= בדיקה קצרה ================= */

})();
