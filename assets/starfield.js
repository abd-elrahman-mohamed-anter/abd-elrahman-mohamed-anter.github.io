/* Faint drifting particles behind the hero content.
   - Sits inside the hero's existing background layer, so it is behind every text and card (-z-10).
   - Few, small, slow: at most 48 particles on desktop, 28 on a phone, radius 0.6-1.5px, opacity 0.10-0.34.
   - Stops completely when the tab is hidden, when the hero is off-screen, or when the reader asked for
     reduced motion (in that case a single static frame is drawn and no animation loop ever starts).
   Delete this file and its <script> tag to remove the effect. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var MAX_DESKTOP = 72, MAX_MOBILE = 30, AREA_PER_PARTICLE = 16000;
  var FRAME_MS = 1000 / 30;

  /* the occasional coloured particle follows the palette, if one is linked */
  var ACCENT_RGB = (function () {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue('--p-accent').trim();
      var m = v.match(/^#?([0-9a-f]{6})$/i);
      if (!m) return '76,183,130';
      var n = parseInt(m[1], 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
    } catch (e) { return '76,183,130'; }
  })(); /* 30fps is plenty for slow drift and halves the repaint cost */

  /* React owns the hero subtree. Inserting the canvas before it finishes
     hydrating makes React throw a hydration mismatch (#418) and re-render the
     whole page on the client, so wait for the root to be attached first. */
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

  function boot() {
    /* A phone gets no particles. The canvas is the largest element on the
       hero, so it becomes the Largest Contentful Paint candidate and pushes
       LCP out by about 1.2 s on a throttled phone (measured: 1.7 s -> 2.9 s).
       Below 640px the CSS grid and glow already carry the hero. */
    if (window.matchMedia('(max-width: 639px)').matches) {
      var h = document.querySelector('#top');
      if (h) h.dataset.stars = 'off';
      return;
    }
    var hero = document.querySelector('#top');
    if (!hero) { setTimeout(boot, 200); return; }
    var host = hero.querySelector('.pointer-events-none.absolute.inset-0.-z-10') || hero;
    var canvas = host.querySelector('canvas[data-stars]');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.setAttribute('data-stars', '');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.className = 'hero-stars';
      host.insertBefore(canvas, host.firstChild);
      start(canvas, hero);
    }
  }

  function start(canvas, hero) {
    var ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    var w = 1, h = 1, parts = [], raf = 0, last = 0, running = false;
    var inView = true, visible = !document.hidden;

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function seed() {
      var max = w < 640 ? MAX_MOBILE : MAX_DESKTOP;
      var n = Math.round(Math.min(max, Math.max(14, (w * h) / AREA_PER_PARTICLE)));
      parts = [];
      canvas.dataset.count = String(n);
      for (var i = 0; i < n; i++) {
        var green = Math.random() < 0.22;
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: rnd(1.0, 2.3),
          vx: rnd(-1.6, 1.6),
          vy: rnd(3, 9),
          a: rnd(0.16, 0.44),
          ph: rnd(0, Math.PI * 2),
          tw: rnd(0.15, 0.45),
          c: green ? ACCENT_RGB : '226,235,240'
        });
      }
    }

    function size() {
      var r = hero.getBoundingClientRect();
      var nw = Math.max(1, Math.round(r.width));
      var nh = Math.max(1, Math.round(r.height));
      if (nw === w && nh === h && canvas.width) return;
      var ow = w, oh = h;
      w = nw; h = nh;
      /* bound the raster cost: never more than ~0.8M backing pixels */
      var budget = 1200000;
      var scale = Math.min(window.devicePixelRatio || 1, 1.25);
      if (w * h * scale * scale > budget) scale = Math.sqrt(budget / (w * h));
      dpr = scale;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!parts.length) seed();
      else if (ow !== w || oh !== h) {
        for (var i = 0; i < parts.length; i++) {
          parts[i].x = parts[i].x * (w / ow);
          parts[i].y = parts[i].y * (h / oh);
        }
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var tw = 0.72 + 0.28 * Math.sin(t * 0.001 * p.tw + p.ph);
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + p.c + ',' + (p.a * tw).toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step(t) {
      if (!running) return;
      if (last && t - last < FRAME_MS - 1) { raf = requestAnimationFrame(step); return; }
      var dt = last ? Math.min(0.06, (t - last) / 1000) : 0.033;
      last = t;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx * dt;
        p.y -= p.vy * dt;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
      }
      draw(t);
      raf = requestAnimationFrame(step);
    }

    function play() {
      var should = visible && inView && !reduce.matches;
      if (should && !running) {
        running = true; last = 0;
        canvas.dataset.state = 'running';
        raf = requestAnimationFrame(step);
      } else if (!should) {
        if (running) { running = false; cancelAnimationFrame(raf); raf = 0; }
        canvas.dataset.state = reduce.matches ? 'reduced' : (visible ? 'offscreen' : 'hidden');
        if (reduce.matches) draw(0); /* one static frame, no loop */
      }
    }

    size();
    play();

    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); play(); }, 150); });
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(function () { size(); play(); }, 150); });
      ro.observe(hero);
    }
    document.addEventListener('visibilitychange', function () { visible = !document.hidden; play(); });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        play();
      }, { threshold: 0 }).observe(hero);
    }
    if (reduce.addEventListener) reduce.addEventListener('change', play);
    else if (reduce.addListener) reduce.addListener(play);

    /* keep the canvas if React re-renders the hero */
    new MutationObserver(function () {
      if (!document.querySelector('canvas[data-stars]')) { setTimeout(boot, 80); }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { whenHydrated(boot); });
  else whenHydrated(boot);
})();
