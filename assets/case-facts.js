/* "By the numbers" strip for each case study.
   Every figure is counted from the repository itself (file tree and file
   contents on GitHub, 2 Jan 2027), not estimated. Nothing here is a duration,
   a percentage or an improvement: those belong in the result paragraph and
   have to come from the person who ran it.
   Loaded on the case study pages only. Delete the file and its <script> tag to
   remove the strip. */
(function () {
  'use strict';
  if (window.__cfLoaded) return;
  window.__cfLoaded = true;

  var D = document;

  /* slug -> [{ n, en, ar }] */
  var FACTS = {
    'petclinic-devsecops-openshift': [
      { n: '2', en: 'GitHub Actions workflows', ar: 'workflow في GitHub Actions' },
      { n: '39', en: 'pipeline steps', ar: 'خطوة في الـpipeline' },
      { n: '17', en: 'Kubernetes manifests', ar: 'ملف manifest لـKubernetes' },
      { n: '22', en: 'Kubernetes objects', ar: 'كائن Kubernetes' }
    ],
    'vulnerability-scanning-on-eks': [
      { n: '28', en: 'Terraform resources', ar: 'مورد Terraform' },
      { n: '5', en: 'Terraform files', ar: 'ملف Terraform' },
      { n: '11', en: 'services across 2 Compose stacks', ar: 'خدمة في مجموعتَي Compose' },
      { n: '9', en: 'Kubernetes objects', ar: 'كائن Kubernetes' }
    ],
    'gitops-azure-devops-to-aks': [
      { n: '3', en: 'pipeline definitions', ar: 'تعريف pipeline' },
      { n: '5', en: 'Dockerfiles', ar: 'ملف Dockerfile' },
      { n: '17', en: 'services across 3 Compose files', ar: 'خدمة في 3 ملفات Compose' },
      { n: '9', en: 'Kubernetes objects', ar: 'كائن Kubernetes' }
    ],
    'eks-terraform-argocd-prometheus': [
      { n: '16', en: 'Terraform resources', ar: 'مورد Terraform' },
      { n: '28', en: 'Kubernetes manifests', ar: 'ملف manifest لـKubernetes' },
      { n: '82', en: 'Kubernetes objects', ar: 'كائن Kubernetes' },
      { n: '5', en: 'Prometheus scrape jobs', ar: 'هدف جمع في Prometheus' }
    ],
    'kubernetes-mysql-grafana': [
      { n: '6', en: 'Kubernetes manifests', ar: 'ملف manifest لـKubernetes' },
      { n: '17', en: 'Kubernetes objects', ar: 'كائن Kubernetes' },
      { n: '3', en: 'Prometheus scrape jobs', ar: 'هدف جمع في Prometheus' },
      { n: '1', en: 'MySQL StatefulSet with a volume claim template', ar: 'MySQL StatefulSet مع volume claim template' }
    ],
    'jenkins-sonarqube-pipeline': [
      { n: '5', en: 'Jenkinsfile stages', ar: 'مرحلة في الـJenkinsfile' },
      { n: '7', en: 'shell steps in the Jenkinsfile', ar: 'أمر shell في الـJenkinsfile' },
      { n: '3', en: 'Dockerfiles', ar: 'ملف Dockerfile' },
      { n: '6', en: 'services in Compose', ar: 'خدمة في Compose' }
    ]
  };

  var TITLE = { en: 'By the numbers', ar: 'بالأرقام' };
  var NOTE = {
    en: 'Counted from the repository, 2 Jan 2027.',
    ar: 'محسوبة من المستودع، 2 يناير 2027.'
  };

  function lang() {
    return (D.documentElement.lang || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }

  function slug() {
    var m = location.pathname.match(/\/projects\/([^/]+)\//);
    return m ? m[1] : '';
  }

  function build() {
    var s = slug();
    var facts = FACTS[s];
    if (!facts) return;
    if (D.getElementById('cf-block')) return;
    var L = lang();

    var anchor = null;
    var cards = D.querySelectorAll('main section.card');
    for (var i = cards.length - 1; i >= 0; i--) {
      if (/border-accent/.test(cards[i].className)) { anchor = cards[i]; break; }
    }
    if (!anchor) anchor = cards[cards.length - 1];
    if (!anchor || !anchor.parentNode) return;

    var sec = D.createElement('section');
    sec.id = 'cf-block';
    sec.className = 'card mt-2 p-3';
    sec.setAttribute('aria-labelledby', 'cf-title');

    var cells = facts.map(function (f) {
      return '<li class="flex flex-col gap-0.5">' +
        '<span class="font-mono text-xl font-semibold text-fg">' + f.n + '</span>' +
        '<span class="text-xs text-muted">' + (L === 'ar' ? f.ar : f.en) + '</span>' +
        '</li>';
    }).join('');

    sec.innerHTML =
      '<h2 id="cf-title" class="eyebrow">' + TITLE[L] + '</h2>' +
      '<ul class="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">' + cells + '</ul>' +
      '<p class="mt-2 text-xs text-muted">' + NOTE[L] + '</p>';

    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  }

  function whenHydrated(cb) {
    var root = D.getElementById('root'), tries = 0;
    (function check() {
      var attached = root && Object.keys(root).some(function (k) { return k.indexOf('__reactContainer') === 0; });
      if (attached && D.readyState === 'complete') {
        requestAnimationFrame(function () { requestAnimationFrame(cb); });
        return;
      }
      if (++tries > 200) { cb(); return; }
      setTimeout(check, 50);
    })();
  }

  whenHydrated(build);

  // React re-renders the page on a language switch; put the block back.
  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      build();
    });
  }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
})();
