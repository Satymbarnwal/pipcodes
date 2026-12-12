// Pipcodes — main.js
(function () {
  // current year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile nav
  var toggle = document.querySelector('.nav__toggle');
  var links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // play preview button
  var btn = document.getElementById('playBtn');
  var video = document.querySelector('.phone__video');
  if (btn && video) {
    btn.addEventListener('click', function () {
      if (video.paused) { video.play(); btn.textContent = '⏸ Pause'; }
      else { video.pause(); btn.textContent = '▶ Play preview'; }
    });
    video.addEventListener('ended', function () { btn.textContent = '▶ Play preview'; });
  }

  // auto-play muted when the phone scrolls into view
  if ('IntersectionObserver' in window && video) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { video.play().catch(function () {}); }
        else { video.pause(); }
      });
    }, { threshold: 0.5 });
    io.observe(video);
  }
})();
