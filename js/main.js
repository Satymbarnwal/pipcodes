// Pipcodes main.js
(function () {
  var doc = document;

  // secret
  try {
    var _k = "UGlwY29kZXMgwrcgYSBaYXAgU3R1ZGlvIGluaXRpYXRpdmUgYnkgWmFwIElubm92YXRpb25zLiBNYWRlIHdpdGggY2FyZSBmb3IgbmV3IGNvZGVycy4=";
    console.log("%c" + decodeURIComponent(escape(atob(_k))), "color:#0F766E;font-family:monospace;font-size:12px;font-weight:bold;");
  } catch (e) {}

  // current year
  var y = doc.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile nav
  var toggle = doc.querySelector('.nav__toggle');
  var links = doc.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // nav shadow on scroll
  var nav = doc.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // video preview button + autoplay in view
  var btn = doc.getElementById('playBtn');
  var video = doc.querySelector('.phone__video');
  if (btn && video) {
    btn.addEventListener('click', function () {
      if (video.paused) { video.play(); btn.innerHTML = '<span class="btn__ico">⏸</span> Pause'; }
      else { video.pause(); btn.innerHTML = '<span class="btn__ico">▶</span> Play preview'; }
    });
    video.addEventListener('ended', function () { btn.innerHTML = '<span class="btn__ico">▶</span> Play preview'; });
  }
  if ('IntersectionObserver' in window && video) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { video.play().catch(function () {}); }
        else { video.pause(); }
      });
    }, { threshold: 0.5 }).observe(video);
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scroll reveal
  if ('IntersectionObserver' in window && !reduce) {
    doc.documentElement.classList.add('reveal-ready');
    var els = doc.querySelectorAll('.section-title,.section-sub,.lesson__copy,.phone,.card,.step,.faq details,.cta__inner');
    els.forEach(function (el) { el.classList.add('revealable'); });
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(function (el) { ro.observe(el); });
  }

  // ---- bring Pip to life ----
  var pip = doc.querySelector('.pip');
  var pupils = doc.getElementById('pipPupils');
  var eyes = doc.getElementById('pipEyes');
  var arm = doc.getElementById('pipArm');
  var stage = doc.querySelector('.pip-stage');
  var bubble = doc.getElementById('pipBubble');
  if (reduce || !pip) return;

  // eyes follow cursor
  var lastMove = Date.now();
  if (pupils) {
    var eyeCenter = function () {
      var r = pip.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height * 0.46 };
    };
    window.addEventListener('mousemove', function (e) {
      var c = eyeCenter(), dx = e.clientX - c.x, dy = e.clientY - c.y;
      var dist = Math.hypot(dx, dy) || 1, max = 7;
      var tx = Math.max(-max, Math.min(max, dx / dist * max));
      var ty = Math.max(-max, Math.min(max, dy / dist * max));
      pupils.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)';
      lastMove = Date.now();
    }, { passive: true });
    setInterval(function () {
      if (Date.now() - lastMove > 2600) {
        var ax = (Math.random() * 2 - 1) * 5, ay = (Math.random() * 2 - 1) * 4;
        pupils.style.transform = 'translate(' + ax.toFixed(1) + 'px,' + ay.toFixed(1) + 'px)';
      }
    }, 1600);
  }

  // natural random blink
  if (eyes) {
    var doBlink = function () { eyes.classList.add('blink'); setTimeout(function () { eyes.classList.remove('blink'); }, 240); };
    (function loop() { doBlink(); setTimeout(loop, 2400 + Math.random() * 3600); })();
  }

  // friendly wave (frequent) + happy hop + wave on hover
  var waveOnce = function () {
    if (!arm) return;
    arm.classList.remove('waving'); void arm.getBoundingClientRect(); arm.classList.add('waving');
    setTimeout(function () { arm.classList.remove('waving'); }, 1750);
  };
  var hopOnce = function () {
    if (!stage) return;
    stage.classList.remove('bounce'); void stage.getBoundingClientRect(); stage.classList.add('bounce');
    setTimeout(function () { stage.classList.remove('bounce'); }, 650);
  };
  setTimeout(waveOnce, 800);
  (function waveLoop() { setTimeout(function () { waveOnce(); waveLoop(); }, 4500 + Math.random() * 2500); })();

  // speech bubble: friendly lines on a gentle cadence
  if (bubble) {
    var lines = ["Hi there!", "Let's code!", "You've got this!", "Ready to build?", "Hello, coder!", "One tag at a time."];
    var i = 0;
    var popBubble = function () {
      bubble.textContent = lines[i % lines.length]; i++;
      bubble.classList.add('show');
      hopOnce();
      setTimeout(function () { bubble.classList.remove('show'); }, 2600);
    };
    setTimeout(function loop() { popBubble(); setTimeout(loop, 7000 + Math.random() * 3000); }, 2200);
  }

  // interactions: wave + hop + greet on hover/tap
  if (stage) {
    stage.addEventListener('mouseenter', function () { waveOnce(); hopOnce(); });
    stage.addEventListener('click', function () { waveOnce(); hopOnce(); if (bubble) { bubble.textContent = "Woohoo!"; bubble.classList.add('show'); setTimeout(function () { bubble.classList.remove('show'); }, 1600); } });
  }
})();
