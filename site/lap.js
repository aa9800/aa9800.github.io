// Replays the recorded patrol lap. The points are the simulated robot's logged positions,
// evenly spaced in simulated time, so the index along the line is also the clock.
// Without this script the page shows the whole route.
(function () {
  var root = document.getElementById('lap');
  if (!root) return;
  var route = root.querySelector('.route');
  var done = root.querySelector('.done');
  var bot = root.querySelector('.bot');
  var controls = root.querySelector('.controls');
  var button = controls.querySelector('button');
  var slider = controls.querySelector('input');
  var clock = controls.querySelector('output');
  var pts = route.getAttribute('points').trim().split(' ').map(function (p) { return p.split(',').map(Number); });
  var LAP_SECONDS = 71.7;
  var REPLAY_MS = 12000;
  var frame = 0;

  function show(t) {
    var at = t * (pts.length - 1);
    var i = Math.min(Math.floor(at), pts.length - 2);
    var a = pts[i], b = pts[i + 1], f = at - i;
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
    // Look a few samples ahead and behind so rounding does not make the robot twitch.
    var p = pts[Math.max(0, i - 2)], q = pts[Math.min(pts.length - 1, i + 3)];
    var turn = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
    done.setAttribute('points', pts.slice(0, i + 1).concat([[x, y]]).join(' '));
    bot.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + turn + ')');
    root.classList.toggle('playing', t < 1);
    clock.textContent = (t * LAP_SECONDS).toFixed(1) + ' s';
    slider.setAttribute('aria-valuetext', clock.textContent + ' into the lap');
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    button.textContent = Number(slider.value) >= 1000 ? 'Replay lap' : 'Continue';
  }
  function play() {
    var from = Number(slider.value) >= 1000 ? 0 : slider.value / 1000;
    var start = performance.now();
    button.textContent = 'Pause';
    (function step(now) {
      var t = Math.min(1, from + Math.max(0, now - start) / REPLAY_MS);
      slider.value = t * 1000;
      show(t);
      if (t < 1) frame = requestAnimationFrame(step); else stop();
    })(start);
  }
  button.addEventListener('click', function () { if (frame) stop(); else play(); });
  slider.addEventListener('input', function () { show(slider.value / 1000); stop(); });

  controls.hidden = false;
  show(1);
  // Play once, when the lab plan first comes into view.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      seen.disconnect();
      if (!frame && Number(slider.value) >= 1000) play();
    }, { threshold: 0.5 });
    seen.observe(root.querySelector('.plan'));
  }
})();
