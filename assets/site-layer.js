/* Site layer: colophon strip + command palette.
   Self-contained: no build step, no dependencies. Works on every prerendered page. */
(function () {
  'use strict';
  if (window.__slLoaded) return;
  window.__slLoaded = true;

  var D = document;
  var W = window;

  /* ------------------------------------------------------------------ *
   * Facts shown in the colophon. Measured on this build, not guessed.
   * ------------------------------------------------------------------ */
  var FACTS = {
    lighthouse: '98 · 100 · 100 · 100',
    lcp: '1.7-2.1 s',
    cls: '0',
    js: '298 kB',
    repos: '33',
    lastPush: { en: '28 Dec 2026', ar: '28 ديسمبر 2026' },
    updated: { en: '2 Jan 2027', ar: '2 يناير 2027' }
  };

  var CASE_STUDIES = [
    {
      slug: 'petclinic-devsecops-openshift',
      en: 'Spring PetClinic DevSecOps pipeline and OpenShift deployment',
      ar: 'Spring PetClinic DevSecOps: بوابات أمان، CI/CD، ونشر على OpenShift'
    },
    {
      slug: 'vulnerability-scanning-on-eks',
      en: 'Automated web vulnerability scanning platform on AWS',
      ar: 'منصة فحص آلي لثغرات الويب على AWS'
    },
    {
      slug: 'gitops-azure-devops-to-aks',
      en: 'GitOps delivery from Azure DevOps to AKS',
      ar: 'تسليم GitOps من Azure DevOps إلى AKS'
    },
    {
      slug: 'eks-terraform-argocd-prometheus',
      en: 'EKS with Terraform, Argo CD and Prometheus',
      ar: 'EKS مع Terraform، Argo CD، Prometheus'
    },
    {
      slug: 'kubernetes-mysql-grafana',
      en: 'Full stack on Kubernetes with MySQL and dashboards',
      ar: 'تطبيق كامل على Kubernetes مع MySQL ولوحات مراقبة'
    },
    {
      slug: 'jenkins-sonarqube-pipeline',
      en: 'Jenkins pipeline: build, scan, then prove it is up',
      ar: 'pipeline في Jenkins: بناء، ثم تحليل، ثم إثبات أنه يعمل'
    }
  ];

  var STR = {
    en: {
      searchPlaceholder: 'Search sections, case studies, repos…',
      searchLabel: 'Search this site',
      openSearch: 'Search this site',
      sections: 'Sections',
      caseStudies: 'Case studies',
      repos: 'Repositories',
      contact: 'Contact',
      actions: 'Actions',
      noResults: 'Nothing matches that.',
      navigate: 'navigate',
      open: 'open',
      close: 'close',
      copyEmail: 'Copy email address',
      copied: 'Email copied',
      copyFailed: 'Could not copy — the address is abdoomohamed4567@gmail.com',
      switchLang: 'Switch to Arabic',
      toTerminal: 'Open the terminal',
      toTop: 'Back to the top',
      allProjects: 'All projects',
      home: 'Home',
      siteFacts: 'Site facts',
      lighthouse: 'Lighthouse mobile',
      lcp: 'LCP',
      cls: 'CLS',
      js: 'JS shipped, 95 kB over the wire',
      publicRepos: 'public repos',
      lastPush: 'last push',
      updated: 'updated',
      search: 'search',
      current: 'you are here'
    },
    ar: {
      searchPlaceholder: 'ابحث في الأقسام، الحالات، المستودعات…',
      searchLabel: 'ابحث في الموقع',
      openSearch: 'ابحث في الموقع',
      sections: 'الأقسام',
      caseStudies: 'حالات الدراسة',
      repos: 'المستودعات',
      contact: 'تواصل',
      actions: 'إجراءات',
      noResults: 'لا شيء يطابق هذا.',
      navigate: 'للتنقل',
      open: 'للفتح',
      close: 'للإغلاق',
      copyEmail: 'انسخ البريد الإلكتروني',
      copied: 'تم نسخ البريد',
      copyFailed: 'لم يتم النسخ — البريد abdoomohamed4567@gmail.com',
      switchLang: 'التبديل إلى الإنجليزية',
      toTerminal: 'افتح الـterminal',
      toTop: 'العودة إلى الأعلى',
      allProjects: 'كل المشاريع',
      home: 'الرئيسية',
      siteFacts: 'حقائق عن الموقع',
      lighthouse: 'Lighthouse على الموبايل',
      lcp: 'LCP',
      cls: 'CLS',
      js: 'حجم JS، 95 kB مضغوطة',
      publicRepos: 'مستودعًا عامًا',
      lastPush: 'آخر دفع',
      updated: 'آخر تحديث',
      search: 'بحث',
      current: 'أنت هنا'
    }
  };

  function lang() {
    var l = (D.documentElement.getAttribute('lang') || 'en').toLowerCase();
    return l.indexOf('ar') === 0 ? 'ar' : 'en';
  }
  function t(key) {
    var table = STR[lang()] || STR.en;
    return table[key] || STR.en[key] || key;
  }
  function isMac() {
    return /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent || '');
  }
  function modKeyLabel() {
    return isMac() ? '⌘ K' : 'Ctrl K';
  }
  function norm(s) {
    return (s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  /* ------------------------------------------------------------------ *
   * Colophon
   * ------------------------------------------------------------------ */
  function buildColophon(force) {
    var existing = D.getElementById('sl-colophon');
    if (existing && !force) return;
    if (existing) existing.remove();
    var L = lang();
    var sec = D.createElement('section');
    sec.id = 'sl-colophon';
    sec.className = 'sl-colophon';
    sec.setAttribute('aria-label', t('siteFacts'));

    var left = D.createElement('div');
    left.className = 'sl-colophon__group';
    left.innerHTML =
      '<span class="sl-colophon__item"><span class="sl-colophon__k">' + t('lighthouse') + '</span> ' +
      '<span class="sl-colophon__v">' + FACTS.lighthouse + '</span></span>' +
      '<span class="sl-colophon__item"><span class="sl-colophon__k">' + t('lcp') + '</span> ' +
      '<span class="sl-colophon__v">' + FACTS.lcp + '</span></span>' +
      '<span class="sl-colophon__item"><span class="sl-colophon__k">' + t('cls') + '</span> ' +
      '<span class="sl-colophon__v">' + FACTS.cls + '</span></span>' +
      '<span class="sl-colophon__item"><span class="sl-colophon__v">' + FACTS.js + '</span> ' +
      '<span class="sl-colophon__k">' + t('js') + '</span></span>';

    var right = D.createElement('div');
    right.className = 'sl-colophon__group';
    right.innerHTML =
      '<span class="sl-colophon__item"><span class="sl-colophon__dot" aria-hidden="true"></span>' +
      '<span class="sl-colophon__v">' + FACTS.repos + '</span> ' +
      '<span class="sl-colophon__k">' + t('publicRepos') + '</span></span>' +
      '<span class="sl-colophon__item"><span class="sl-colophon__k">' + t('lastPush') + '</span> ' +
      '<span class="sl-colophon__v">' + FACTS.lastPush[L] + '</span></span>' +
      '<span class="sl-colophon__item"><span class="sl-colophon__k">' + t('updated') + '</span> ' +
      '<span class="sl-colophon__v">' + FACTS.updated[L] + '</span></span>' +
      '<span class="sl-colophon__item"><button type="button" class="sl-colophon__btn" data-sl-open>' +
      '<span class="sl-colophon__only-wide">' + modKeyLabel() + ' </span>' + t('search') + '</button></span>';

    sec.appendChild(left);
    sec.appendChild(right);
    D.body.appendChild(sec);
  }

  /* ------------------------------------------------------------------ *
   * Header trigger
   * ------------------------------------------------------------------ */
  function headerSlot() {
    var nav = D.querySelector('header nav');
    if (!nav) return null;
    var kids = nav.children;
    for (var i = kids.length - 1; i >= 0; i--) {
      if (kids[i].tagName === 'DIV') return kids[i];
    }
    return null;
  }


  /* ------------------------------------------------------------------ *
   * Pipeline rail: the 01..06 sections as a stage list in the margin.
   * ------------------------------------------------------------------ */
  function buildRail() {
    if (!D.getElementById('top') || D.getElementById('sl-rail')) return;
    var stages = [
      ['bento', '01', 'About'],
      ['experience', '02', 'Experience'],
      ['projects', '03', 'Projects'],
      ['infra', '04', 'Production'],
      ['terminal', '05', 'Terminal'],
      ['contact', '06', 'Contact']
    ].filter(function (s) { return D.getElementById(s[0]); });
    if (stages.length < 4) return;

    var rail = D.createElement('nav');
    rail.id = 'sl-rail';
    rail.className = 'sl-rail';
    rail.setAttribute('aria-label', t('sections'));
    var html = '<div class="sl-rail__track" aria-hidden="true"><div class="sl-rail__fill" id="sl-rail-fill"></div></div>';
    stages.forEach(function (s) {
      html += '<a href="#' + s[0] + '" data-stage="' + s[0] + '"><span>' + s[1] + ' ' + s[2] + '</span></a>';
    });
    rail.innerHTML = html;
    D.body.appendChild(rail);

    var links = Array.prototype.slice.call(rail.querySelectorAll('a'));
    var fill = rail.querySelector('#sl-rail-fill');

    function update() {
      var vh = W.innerHeight;
      var mid = W.scrollY + vh * 0.5;
      var active = null;
      links.forEach(function (a) {
        var sec = D.getElementById(a.getAttribute('data-stage'));
        if (!sec) return;
        var top = sec.getBoundingClientRect().top + W.scrollY;
        if (top <= mid) active = a;
      });
      links.forEach(function (a) { a.setAttribute('aria-current', a === active ? 'true' : 'false'); });
      var first = D.getElementById(links[0].getAttribute('data-stage'));
      var last = D.getElementById(links[links.length - 1].getAttribute('data-stage'));
      if (first && last && fill) {
        var start = first.getBoundingClientRect().top + W.scrollY;
        var end = last.getBoundingClientRect().top + W.scrollY;
        var p = (W.scrollY + vh * 0.5 - start) / Math.max(1, end - start);
        fill.style.height = Math.max(0, Math.min(1, p)) * 100 + '%';
      }
    }
    var ticking = false;
    W.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    W.addEventListener('resize', update);
    update();
  }

  function ensureScrollableFocusable() {
    // Anything that scrolls has to be reachable by keyboard (axe:
    // scrollable-region-focusable). On a phone that is the nav list, the
    // architecture diagrams and the terminal log.
    var all = D.querySelectorAll('main *, header nav ul, footer *');
    Array.prototype.forEach.call(all, function (el) {
      var scrolls = el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2;
      if (!scrolls) return;
      var cs = W.getComputedStyle(el);
      var scrollable = /(auto|scroll)/.test(cs.overflowX) || /(auto|scroll)/.test(cs.overflowY);
      if (!scrollable) return;
      if (el.hasAttribute('tabindex') || /^(A|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      el.setAttribute('tabindex', '0');
    });
  }

  function ensureNavScrollable() {
    // Below 640px the nav link list scrolls horizontally (the mobile fix in the
    // main stylesheet). A scrollable region has to be reachable by keyboard.
    var ul = D.querySelector('header nav ul');
    if (!ul) return;
    var scrolls = ul.scrollWidth > ul.clientWidth + 1;
    if (scrolls && !ul.hasAttribute('tabindex')) {
      ul.setAttribute('tabindex', '0');
      ul.setAttribute('aria-label', t('sections'));
    } else if (!scrolls && ul.hasAttribute('tabindex')) {
      ul.removeAttribute('tabindex');
      ul.removeAttribute('aria-label');
    }
  }

  function ensureTrigger() {
    ensureScrollableFocusable();
    ensureNavScrollable();
    var slot = headerSlot();
    if (!slot) return;
    if (D.getElementById('sl-trigger')) return;
    var b = D.createElement('button');
    b.type = 'button';
    b.id = 'sl-trigger';
    b.className = 'sl-trigger';
    b.setAttribute('data-sl-open', '');
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>' +
      '<span class="sl-trigger__keys">' + modKeyLabel() + '</span>' +
      '<span class="sl-sr">' + t('openSearch') + '</span>';
    slot.appendChild(b);
  }

  /* ------------------------------------------------------------------ *
   * Palette index, built from the page plus the site map
   * ------------------------------------------------------------------ */
  function sectionTitle(sec) {
    var id = sec.getAttribute('aria-labelledby');
    var h = id ? D.getElementById(id) : null;
    if (!h) h = sec.querySelector('h1, h2');
    if (!h) return '';
    return (h.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function buildIndex() {
    var items = [];
    var onHome = !!D.getElementById('top');

    // Sections present on this page
    Array.prototype.forEach.call(D.querySelectorAll('main section[id]'), function (sec) {
      var title = sectionTitle(sec);
      if (!title) return;
      items.push({
        group: 'sections',
        label: title,
        sub: '#' + sec.id,
        href: onHome ? '#' + sec.id : '/#' + sec.id,
        samePage: onHome,
        keys: sec.id
      });
    });

    // Case studies: from the cards when they are on the page, else from the map
    CASE_STUDIES.forEach(function (cs, i) {
      var title = lang() === 'ar' ? cs.ar : cs.en;
      items.push({
        group: 'caseStudies',
        label: title,
        sub: '/projects/' + cs.slug,
        href: '/projects/' + cs.slug + '/',
        samePage: false,
        keys: cs.slug + ' ' + cs.en
      });
    });

    // Repositories listed under "More on GitHub"
    var seen = {};
    Array.prototype.forEach.call(
      D.querySelectorAll('a[href*="github.com/abd-elrahman-mohamed-anter/"]'),
      function (a) {
        var href = a.getAttribute('href') || '';
        if (/github\.com\/abd-elrahman-mohamed-anter\/?$/.test(href)) return;
        if (a.closest('article') || a.closest('footer')) return; // case-study cards, site source link
        if (seen[href]) return;
        var mono = a.querySelector('span.font-mono');
        var name = mono ? (mono.textContent || '').trim() : href.split('/').filter(Boolean).pop();
        if (!name) return;
        seen[href] = 1;
        var parts = [];
        Array.prototype.forEach.call(a.children, function (el) {
          var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
          if (txt && txt !== name) parts.push(txt);
        });
        var text = parts.join(' · ');
        items.push({
          group: 'repos',
          label: name,
          sub: text.slice(0, 74),
          href: href,
          external: true,
          keys: text
        });
      }
    );

    // Contact routes
    Array.prototype.forEach.call(D.querySelectorAll('#contact a[href]'), function (a) {
      var href = a.getAttribute('href');
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!href || href.charAt(0) === '#') return;
      if (href.indexOf('mailto:') === 0) label = label || 'Email';
      items.push({
        group: 'contact',
        label: label || href,
        sub: href.replace(/^mailto:/, '').replace(/^https?:\/\//, '').slice(0, 46),
        href: href,
        external: href.indexOf('http') === 0 || href.indexOf('mailto:') === 0,
        keys: href
      });
    });

    // Actions
    items.push({
      group: 'actions',
      label: t('copyEmail'),
      sub: 'abdoomohamed4567@gmail.com',
      action: 'copy',
      keys: 'copy email clipboard'
    });
    if (D.querySelector('#term-in')) {
      items.push({ group: 'actions', label: t('toTerminal'), sub: '#terminal', action: 'terminal', keys: 'terminal shell' });
    }
    items.push({ group: 'actions', label: t('switchLang'), sub: lang() === 'ar' ? 'EN' : 'AR', action: 'lang', keys: 'language arabic english' });
    items.push({ group: 'actions', label: t('toTop'), sub: '↑', action: 'top', keys: 'top' });

    return items;
  }

  /* ------------------------------------------------------------------ *
   * Palette
   * ------------------------------------------------------------------ */
  var renderedLang = 'en';
  var ui = null;
  var state = { items: [], filtered: [], active: 0, lastFocus: null };

  function buildPalette() {
    var overlay = D.createElement('div');
    overlay.className = 'sl-overlay';
    overlay.id = 'sl-overlay';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="sl-panel" role="dialog" aria-modal="true" aria-label="' + t('searchLabel') + '">' +
      '<div class="sl-search">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>' +
      '<input id="sl-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
      'role="combobox" aria-expanded="true" aria-controls="sl-list" aria-autocomplete="list" ' +
      'placeholder="' + t('searchPlaceholder') + '" aria-label="' + t('searchLabel') + '">' +
      '<span class="sl-esc">esc</span>' +
      '</div>' +
      '<div class="sl-list" id="sl-list" role="listbox" aria-label="' + t('searchLabel') + '"></div>' +
      '<div class="sl-foot"><span><kbd>↑</kbd><kbd>↓</kbd> ' + t('navigate') + '</span>' +
      '<span><kbd>↵</kbd> ' + t('open') + '</span><span><kbd>esc</kbd> ' + t('close') + '</span></div>' +
      '</div>';
    D.body.appendChild(overlay);

    ui = {
      overlay: overlay,
      panel: overlay.querySelector('.sl-panel'),
      input: overlay.querySelector('#sl-input'),
      list: overlay.querySelector('#sl-list')
    };

    ui.input.addEventListener('input', function () {
      state.active = 0;
      render();
    });
    ui.input.addEventListener('keydown', onKey);
    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) close();
    });
    ui.list.addEventListener('click', function (e) {
      var el = e.target.closest('[data-idx]');
      if (!el) return;
      state.active = Number(el.getAttribute('data-idx'));
      activate();
    });
    ui.list.addEventListener('mousemove', function (e) {
      var el = e.target.closest('[data-idx]');
      if (!el) return;
      var i = Number(el.getAttribute('data-idx'));
      if (i !== state.active) {
        state.active = i;
        paintActive();
      }
    });
  }

  function groupLabel(g) {
    return t(g);
  }

  function score(item, q) {
    if (!q) return 1;
    var label = norm(item.label);
    var keys = norm(item.keys || '');
    if (label.indexOf(q) === 0) return 100;
    if (label.indexOf(q) > -1) return 60;
    if (keys.indexOf(q) > -1) return 30;
    // loose subsequence match, for half-remembered names
    var i = 0;
    for (var c = 0; c < label.length && i < q.length; c++) {
      if (label.charAt(c) === q.charAt(i)) i++;
    }
    return i === q.length ? 10 : 0;
  }

  function filterItems(q) {
    var out = [];
    state.items.forEach(function (it) {
      var s = score(it, q);
      if (s > 0) out.push({ item: it, score: s });
    });
    out.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return 0;
    });
    var order = ['actions', 'sections', 'caseStudies', 'repos', 'contact'];
    var groups = {};
    out.forEach(function (r) {
      var g = r.item.group;
      (groups[g] = groups[g] || []).push(r.item);
    });
    var flat = [];
    order.forEach(function (g) {
      if (!groups[g]) return;
      groups[g].slice(0, 7).forEach(function (it) {
        flat.push(it);
      });
    });
    return flat;
  }

  function render() {
    var q = norm(ui.input.value);
    state.filtered = filterItems(q);
    if (state.active >= state.filtered.length) state.active = Math.max(0, state.filtered.length - 1);

    if (!state.filtered.length) {
      ui.list.innerHTML = '<div class="sl-empty">' + t('noResults') + '</div>';
      ui.input.removeAttribute('aria-activedescendant');
      return;
    }

    var html = '';
    var lastGroup = null;
    state.filtered.forEach(function (it, i) {
      if (it.group !== lastGroup) {
        html += '<div class="sl-group" role="presentation">' + groupLabel(it.group) + '</div>';
        lastGroup = it.group;
      }
      html +=
        '<div class="sl-item" role="option" id="sl-opt-' + i + '" data-idx="' + i + '" aria-selected="' +
        (i === state.active ? 'true' : 'false') + '">' +
        '<span class="sl-item__label">' + escapeHtml(it.label) + '</span>' +
        (it.sub ? '<span class="sl-item__sub">' + escapeHtml(it.sub) + '</span>' : '') +
        '</div>';
    });
    ui.list.innerHTML = html;
    ui.input.setAttribute('aria-activedescendant', 'sl-opt-' + state.active);
    paintActive();
  }

  function paintActive() {
    Array.prototype.forEach.call(ui.list.querySelectorAll('.sl-item'), function (el) {
      var i = Number(el.getAttribute('data-idx'));
      var on = i === state.active;
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        el.scrollIntoView({ block: 'nearest' });
        ui.input.setAttribute('aria-activedescendant', el.id);
      }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (state.filtered.length) {
        state.active = (state.active + 1) % state.filtered.length;
        paintActive();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (state.filtered.length) {
        state.active = (state.active - 1 + state.filtered.length) % state.filtered.length;
        paintActive();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activate();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  }

  function open() {
    if (!ui) buildPalette();
    state.lastFocus = D.activeElement;
    state.items = buildIndex();
    state.active = 0;
    ui.input.value = '';
    ui.overlay.hidden = false;
    D.documentElement.style.overflow = 'hidden';
    render();
    ui.input.focus();
  }

  function close() {
    if (!ui || ui.overlay.hidden) return;
    ui.overlay.hidden = true;
    D.documentElement.style.overflow = '';
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function toast(msg) {
    var el = D.createElement('div');
    el.className = 'sl-toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    D.body.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 2200);
  }

  function activate() {
    var it = state.filtered[state.active];
    if (!it) return;
    if (it.action === 'copy') {
      copyEmail();
      close();
      return;
    }
    if (it.action === 'lang') {
      var btn = D.querySelector('header button[lang]');
      close();
      if (btn) btn.click();
      return;
    }
    if (it.action === 'terminal') {
      close();
      var input = D.getElementById('term-in');
      if (input) {
        input.scrollIntoView({ block: 'center' });
        input.focus();
      }
      return;
    }
    if (it.action === 'top') {
      close();
      W.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (it.samePage) {
      close();
      var target = D.getElementById(it.href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var h = target.querySelector('h1, h2');
        if (h) {
          h.setAttribute('tabindex', '-1');
          h.focus({ preventScroll: true });
        }
      }
      return;
    }
    close();
    W.location.href = it.href;
  }

  function copyEmail() {
    var addr = 'abdoomohamed4567@gmail.com';
    function done() {
      toast(t('copied') + ' · ' + addr);
    }
    function fail() {
      toast(t('copyFailed'));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(done, fail);
    } else {
      try {
        var ta = D.createElement('textarea');
        ta.value = addr;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        D.body.appendChild(ta);
        ta.select();
        D.execCommand('copy');
        ta.remove();
        done();
      } catch (e) {
        fail();
      }
    }
  }

  /* ------------------------------------------------------------------ *
   * Wiring
   * ------------------------------------------------------------------ */
  function onDocKey(e) {
    var k = e.key || '';
    var mod = e.metaKey || e.ctrlKey;
    if (mod && (k === 'k' || k === 'K')) {
      e.preventDefault();
      if (ui && !ui.overlay.hidden) close();
      else open();
      return;
    }
    if (k === '/' && !ui) {
      var el = D.activeElement;
      var typing =
        el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      if (!typing) {
        e.preventDefault();
        open();
      }
    }
  }

  function refreshText() {
    // Re-render the layer only when the language really changed. The app writes
    // lang/dir on every mount, and re-rendering on that would relayout the page
    // after paint (which pushes Largest Contentful Paint out by a second).
    if (lang() === renderedLang) return;
    renderedLang = lang();
    buildColophon(true);
    var rail = D.getElementById('sl-rail');
    if (rail) { rail.remove(); buildRail(); }
    var trig = D.getElementById('sl-trigger');
    if (trig) {
      var sr = trig.querySelector('.sl-sr');
      if (sr) sr.textContent = t('openSearch');
    }
    if (ui) {
      ui.input.setAttribute('placeholder', t('searchPlaceholder'));
      ui.input.setAttribute('aria-label', t('searchLabel'));
      ui.panel.setAttribute('aria-label', t('searchLabel'));
      var foot = ui.overlay.querySelector('.sl-foot');
      if (foot) {
        foot.innerHTML =
          '<span><kbd>↑</kbd><kbd>↓</kbd> ' + t('navigate') + '</span>' +
          '<span><kbd>↵</kbd> ' + t('open') + '</span>' +
          '<span><kbd>esc</kbd> ' + t('close') + '</span>';
      }
    }
  }

  function start() {
    // The markup is prerendered in English; only rewrite it when the saved
    // language is Arabic, so the first paint is not disturbed.
    if (lang() === 'ar') {
      renderedLang = 'ar';
      buildColophon(true);
    }
    // The page is prerendered and then hydrated by the app; inserting into the
    // header before hydration finishes makes React report a mismatch. Wait for
    // the load event, then place it and check again a couple of times.
    var tries = [500, 1500, 3000];
    function later() {
      tries.forEach(function (ms) {
        setTimeout(ensureTrigger, ms);
        setTimeout(buildRail, ms);
      });
    }
    if (D.readyState === 'complete') later();
    else W.addEventListener('load', later);
    D.addEventListener('keydown', onDocKey);

    // A shared link can carry the language, as in /?lang=ar. The app reads that
    // on the home page only, so on the other pages apply it here through the
    // app's own switch, which also saves the choice for the next page.
    var langDone = false;
    function applyUrlLang() {
      if (langDone) return;
      var m = /[?&]lang=(ar|en)\b/.exec(W.location.search);
      if (!m) return;
      if (lang() === m[1]) { langDone = true; return; }
      var btn = D.querySelector('header button[lang]');
      if (!btn) return;
      langDone = true;
      btn.click();
    }
    [400, 1200, 2500].forEach(function (ms) { setTimeout(applyUrlLang, ms); });
    D.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-sl-open]');
      if (opener) {
        e.preventDefault();
        open();
        return;
      }
    });

    // React re-renders the header on a language switch; put the trigger back.
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        ensureTrigger();
      });
    });
    var header = D.querySelector('header');
    if (header) mo.observe(header, { childList: true, subtree: true });

    // The app writes lang/dir on <html>; follow it. A language switch makes the
    // app re-render the header, so put the trigger back once it has settled.
    new MutationObserver(function () {
      refreshText();
      setTimeout(ensureTrigger, 250);
      setTimeout(ensureTrigger, 900);
    }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start);
  else start();
})();
