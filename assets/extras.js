/* Layer of additions on top of the built bundle.
   - Groups the flat stack chips under domain labels.
   - Adds the verification link + issue year to the AWS certification, and a languages line.
   Everything here is built from text that already exists on the page, plus the badge URL
   from the CV. Loaded from index.html only; delete this file and its <script> tag to revert. */
(function () {
  var CREDLY = 'https://www.credly.com/badges/05fa6725-62b7-44ee-90ce-f459a7effc29/public_url';

  var GROUPS = [
    { en: 'Cloud', ar: 'السحابة', items: ['AWS', 'Azure'] },
    { en: 'Containers & orchestration', ar: 'الحاويات والتشغيل', items: ['Kubernetes', 'Helm', 'Docker'] },
    { en: 'Infrastructure as code', ar: 'البنية التحتية ككود', items: ['Terraform', 'CloudFormation', 'Ansible'] },
    { en: 'CI/CD & GitOps', ar: 'CI/CD و GitOps', items: ['Argo CD', 'GitLab CI/CD', 'GitHub Actions', 'Azure DevOps', 'Jenkins'] },
    { en: 'Monitoring & incidents', ar: 'المراقبة والحوادث', items: ['Prometheus', 'Alertmanager', 'Grafana'] },
    { en: 'OS, web & data', ar: 'أنظمة التشغيل والويب والبيانات', items: ['Linux', 'Nginx', 'Nginx Proxy Manager', 'PostgreSQL', 'Odoo 17'] },
    { en: 'Scripting & tooling', ar: 'السكربتات والأدوات', items: ['Bash', 'Python', 'Git', 'OWASP ZAP'] }
  ];

  var TOOLS = null;

  function lang() {
    return (document.documentElement.lang || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }

  function chipList() {
    var lists = document.querySelectorAll('#bento ul');
    for (var i = 0; i < lists.length; i++) {
      var chips = lists[i].querySelectorAll(':scope > li.chip');
      if (chips.length >= 8) return { ul: lists[i], chips: chips };
    }
    return null;
  }

  function buildGroups(tools, L) {
    var frag = document.createDocumentFragment();
    var used = {};
    GROUPS.forEach(function (g) {
      var items = g.items.filter(function (t) { return tools.indexOf(t) >= 0; });
      if (!items.length) return;
      items.forEach(function (t) { used[t] = 1; });
      frag.appendChild(groupNode(g[L], items));
    });
    var rest = tools.filter(function (t) { return !used[t]; });
    if (rest.length) frag.appendChild(groupNode(L === 'ar' ? 'أخرى' : 'Other', rest));
    return frag;
  }

  function groupNode(label, items) {
    var li = document.createElement('li');
    li.className = 'sk-group';
    var lab = document.createElement('span');
    lab.className = 'sk-group-label';
    lab.textContent = label;
    var wrap = document.createElement('span');
    wrap.className = 'sk-group-items';
    items.forEach(function (t) {
      var s = document.createElement('span');
      s.className = 'chip';
      s.textContent = t;
      wrap.appendChild(s);
    });
    li.appendChild(lab);
    li.appendChild(wrap);
    return li;
  }

  function applyStack() {
    var L = lang();
    var done = document.querySelector('#bento ul[data-sk]');
    if (done && done.getAttribute('data-lang') === L) return;

    var found = chipList();
    if (found) {
      TOOLS = [];
      found.chips.forEach(function (c) { TOOLS.push(c.textContent.trim()); });
    }
    if (!TOOLS || !TOOLS.length) return;

    var ul = (found && found.ul) || done;
    if (!ul) return;
    ul.textContent = '';
    ul.appendChild(buildGroups(TOOLS, L));
    ul.setAttribute('data-sk', 'grouped');
    ul.setAttribute('data-lang', L);
  }

  function certCard() {
    var cards = document.querySelectorAll('#bento article');
    for (var i = 0; i < cards.length; i++) {
      var heads = cards[i].querySelectorAll('h3');
      for (var j = 0; j < heads.length; j++) {
        if (/^(الشهادات|Certifications)$/i.test(heads[j].textContent.trim())) return cards[i];
      }
    }
    return null;
  }

  function applyCert() {
    var L = lang();
    var card = certCard();
    if (!card) return;

    var existing = card.querySelector('[data-extras]');
    if (existing) {
      if (existing.getAttribute('data-lang') === L) return;
      card.querySelectorAll('[data-extras]').forEach(function (n) { n.remove(); });
    }

    var items = card.querySelectorAll('li');
    var target = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].className.indexOf('cert-meta') < 0 && /AWS Certified Solutions Architect/i.test(items[i].textContent)) { target = items[i]; break; }
    }
    if (!target) return;

    var meta = document.createElement('li');
    meta.className = 'cert-meta';
    meta.setAttribute('data-extras', '');
    meta.setAttribute('data-lang', L);

    var issued = document.createElement('span');
    issued.textContent = L === 'ar' ? 'صدرت في أبريل 2026' : 'Issued Apr 2026';

    var sep = document.createElement('span');
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '·';

    var verify = document.createElement('a');
    verify.className = 'cert-verify';
    verify.href = CREDLY;
    verify.target = '_blank';
    verify.rel = 'noopener';
    verify.textContent = L === 'ar' ? 'تحقّق من الشهادة ↗' : 'Verify badge ↗';

    meta.appendChild(issued);
    meta.appendChild(sep);
    meta.appendChild(verify);
    target.parentNode.insertBefore(meta, target.nextSibling);

    var block = document.createElement('div');
    block.className = 'flex flex-col gap-1';
    block.setAttribute('data-extras', '');
    block.setAttribute('data-lang', L);

    var head = document.createElement('h3');
    head.className = 'eyebrow';
    head.textContent = L === 'ar' ? 'اللغات' : 'Languages';

    var list = document.createElement('ul');
    list.className = 'flex flex-col gap-1';
    (L === 'ar'
      ? ['العربية — لغة أم', 'الإنجليزية — احترافية']
      : ['Arabic — native', 'English — professional working proficiency']
    ).forEach(function (t) {
      var li = document.createElement('li');
      li.className = 'text-sm text-fg';
      li.textContent = t;
      list.appendChild(li);
    });

    block.appendChild(head);
    block.appendChild(list);
    card.appendChild(block);
  }

  var scheduled = false;
  /* Wait for React to finish hydrating before touching the DOM it owns.
     Mutating first is what made React throw a hydration mismatch (#418) and
     re-render the whole page on the client. */
  function whenHydrated(cb) {
    var root = document.getElementById('root'), tries = 0;
    (function check() {
      var attached = root && Object.keys(root).some(function (k) { return k.indexOf('__reactContainer') === 0; });
      if (attached && document.readyState === 'complete') {
        requestAnimationFrame(function () { requestAnimationFrame(cb); });
        return;
      }
      if (++tries > 240) { cb(); return; }
      setTimeout(check, 50);
    })();
  }
  function tick() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      applyStack();
      applyCert();
    });
  }

  function boot() {
    if (!document.querySelector('#bento')) { setTimeout(boot, 150); return; }
    whenHydrated(tick);
    new MutationObserver(tick).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('click', function () { setTimeout(tick, 60); setTimeout(tick, 250); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
