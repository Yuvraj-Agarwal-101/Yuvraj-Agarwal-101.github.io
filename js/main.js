(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var S = window.SITE || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.textContent = html;
    return n;
  }

  // ---------- Render content ----------
  function ext(cls, label, url) {
    var a = el('a', cls, label); a.href = url;
    if (!/^mailto:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  var grid = document.getElementById('project-grid');
  (S.projects || []).forEach(function (p) {
    var card = el('article', 'card');
    var media = el('div', 'card-media');
    if (p.image) {
      var isVideo = /\.(mp4|webm)$/i.test(p.image);
      var m = el(isVideo ? 'video' : 'img'); m.src = p.image;
      if (isVideo) { m.muted = true; m.loop = true; m.autoplay = !reduceMotion; m.playsInline = true; }
      else { m.alt = p.title; m.loading = 'lazy'; }
      media.appendChild(m);
    } else if (p.stat) {
      media.appendChild(el('strong', null, p.stat)); media.appendChild(el('span', null, p.statLabel));
    }
    var body = el('div', 'card-body');
    body.appendChild(el('h3', null, p.title));
    body.appendChild(el('p', null, p.tagline));
    body.appendChild(el('div', 'tags', (p.tags || []).join(' / ')));
    var d = el('details'); d.appendChild(el('summary', null, 'Case study'));
    var dl = el('dl');
    [['Problem', p.problem], ['Approach', p.approach], ['Result', p.result], ['What I learned', p.learned]].forEach(function (r) {
      if (!r[1]) return;
      dl.appendChild(el('dt', null, r[0])); dl.appendChild(el('dd', null, r[1]));
    });
    if (dl.children.length) { d.appendChild(dl); body.appendChild(d); }
    var links = el('div', 'card-links');
    (p.links || []).forEach(function (l, i) { links.appendChild(ext(i ? 'pill pill-line' : 'pill pill-solid', l.label + ' →', l.url)); });
    body.appendChild(links);
    card.appendChild(media); card.appendChild(body);
    grid.appendChild(card);
  });
  function slide(dir) { grid.scrollBy({ left: dir * (grid.firstElementChild.offsetWidth + 16), behavior: reduceMotion ? 'auto' : 'smooth' }); }
  document.getElementById('prev').addEventListener('click', function () { slide(-1); });
  document.getElementById('next').addEventListener('click', function () { slide(1); });

  var tl = document.getElementById('timeline');
  (S.experience || []).forEach(function (x) {
    var li = el('li', 'row'), box = el('div', 'row-in wrap');
    box.appendChild(el('span', 'when', x.when));
    box.appendChild(el('span', null, x.org));
    box.appendChild(el('span', 'role', x.role));
    var ul = el('ul');
    (x.points || []).forEach(function (pt) { ul.appendChild(el('li', null, pt)); });
    box.appendChild(ul); li.appendChild(box); tl.appendChild(li);
  });

  var sg = document.getElementById('skills-grid');
  Object.keys(S.skills || {}).forEach(function (group) {
    var box = el('div', 'box reveal');
    box.appendChild(el('h3', null, group));
    box.appendChild(el('p', null, S.skills[group].join('  /  ')));
    sg.appendChild(box);
  });

  var C = S.contact || {};
  document.querySelectorAll('[data-links]').forEach(function (row) {
    if (row.hasAttribute('data-email') && C.email) row.appendChild(ext('pill pill-solid', C.email, 'mailto:' + C.email));
    (C.links || []).forEach(function (l) { row.appendChild(ext('pill pill-line', l.label, l.url)); });
  });

  // ---------- Photo: a "sensor window" shows tracked feature points and detections ----------
  var me = document.getElementById('me'), win = document.getElementById('win');
  var sensor = document.getElementById('sensor'), readout = document.getElementById('readout');
  function place(x, y) { win.setAttribute('x', x); win.setAttribute('y', y); }
  function look(e) {
    var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(me.getScreenCTM().inverse());
    var x = p.x - 220, y = p.y - 220;
    place(x, y);
    sensor.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    sensor.setAttribute('visibility', 'visible');
    readout.textContent = 'TRACKING  x ' + Math.round(p.x) + '  y ' + Math.round(p.y);
  }
  me.addEventListener('pointermove', look);
  me.addEventListener('pointerdown', look);
  me.addEventListener('pointerleave', function (e) {
    if (e.pointerType !== 'mouse') return;
    place(-999, -999); sensor.setAttribute('visibility', 'hidden');
  });
  if (reduceMotion) me.querySelector('.drone').remove();
  document.getElementById('status').textContent = S.status || '';
  function tick() {
    document.getElementById('clock').textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', hour12: false });
  }
  tick(); setInterval(tick, 15000);
  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- Hero: rotate what I build ----------
  var words = ['drone swarms', 'flight controllers', 'underwater robots', 'racing drones'], w = 0;
  var rot = document.getElementById('rotate');
  if (!reduceMotion) setInterval(function () {
    rot.classList.add('out');
    setTimeout(function () { w = (w + 1) % words.length; rot.textContent = words[w]; rot.classList.remove('out'); }, 300);
  }, 2600);

  // ---------- Theme toggle ----------
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // ---------- Scroll reveal ----------
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (n) { io.observe(n); });
  } else { items.forEach(function (n) { n.classList.add('in'); }); }

  // ---------- Hero: an autonomous drone that senses and decides ----------
  // Sense: range rays detect obstacles. Decide: steer toward goal, away from
  // obstacles. Act: update velocity/position. Goal = cursor, else wander.
  var canvas = document.getElementById('hero-canvas');
  var ctx = canvas.getContext('2d');
  var W, H, dpr;
  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
  var mouse = { x: null, y: null, t: 0 };
  var obstacles = [], agent, goal, trail = [];
  var RAYS = 9, FOV = Math.PI * 0.9, RANGE = 80;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    init();
  }
  function init() {
    var n = Math.max(4, Math.round(W * H / 40000));
    obstacles = [];
    for (var i = 0; i < n; i++) {
      obstacles.push({
        x: Math.random() * W, y: Math.random() * H, r: 12 + Math.random() * 20,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25
      });
    }
    agent = { x: W * .2, y: H * .5, vx: 1, vy: 0, a: 0 };
    goal = { x: W * .7, y: H * .5 };
    trail = [];
  }

  // distance along a ray to the nearest obstacle (null if none within RANGE)
  function cast(x, y, ang) {
    var best = RANGE, dx = Math.cos(ang), dy = Math.sin(ang);
    for (var i = 0; i < obstacles.length; i++) {
      var o = obstacles[i], fx = o.x - x, fy = o.y - y;
      var proj = fx * dx + fy * dy;
      if (proj < 0) continue;
      var perp2 = fx * fx + fy * fy - proj * proj;
      if (perp2 > o.r * o.r) continue;
      var d = proj - Math.sqrt(o.r * o.r - perp2);
      if (d > 0 && d < best) best = d;
    }
    return best;
  }

  function step() {
    var now = performance.now();
    // goal: cursor if recently moved, otherwise wander between waypoints
    if (mouse.x != null && now - mouse.t < 3000) { goal.x = mouse.x; goal.y = mouse.y; }
    else if (Math.hypot(goal.x - agent.x, goal.y - agent.y) < 40) {
      goal.x = 60 + Math.random() * (W - 120); goal.y = 60 + Math.random() * (H - 120);
    }
    obstacles.forEach(function (o) {
      o.x += o.vx; o.y += o.vy;
      if (o.x < -o.r) o.x = W + o.r; if (o.x > W + o.r) o.x = -o.r;
      if (o.y < -o.r) o.y = H + o.r; if (o.y > H + o.r) o.y = -o.r;
    });

    // SENSE + DECIDE
    var heading = Math.atan2(agent.vy, agent.vx);
    var toGoal = Math.atan2(goal.y - agent.y, goal.x - agent.x);
    var steer = Math.atan2(Math.sin(toGoal - heading), Math.cos(toGoal - heading)) * 0.9;
    agent.rays = [];
    for (var i = 0; i < RAYS; i++) {
      var off = -FOV / 2 + (FOV * i) / (RAYS - 1);
      var d = cast(agent.x, agent.y, heading + off);
      agent.rays.push({ off: off, d: d });
      if (d < RANGE) steer -= Math.sign(off || 0.01) * (1 - d / RANGE) * 2.2;  // turn away from near hits
    }
    // ACT
    var speed = 1.8;
    heading += Math.max(-0.08, Math.min(0.08, steer * 0.08));
    agent.vx = Math.cos(heading) * speed; agent.vy = Math.sin(heading) * speed;
    agent.x += agent.vx; agent.y += agent.vy;
    if (agent.x < 0 || agent.x > W || agent.y < 0 || agent.y > H) { // keep in view
      agent.x = Math.max(0, Math.min(W, agent.x)); agent.y = Math.max(0, Math.min(H, agent.y));
      heading += Math.PI * 0.6; agent.vx = Math.cos(heading); agent.vy = Math.sin(heading);
    }
    trail.push({ x: agent.x, y: agent.y }); if (trail.length > 90) trail.shift();
  }

  function draw() {
    var accent = css('--accent'), muted = css('--muted'), line = css('--line');
    ctx.clearRect(0, 0, W, H);
    // obstacles
    obstacles.forEach(function (o) {
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.283);
      ctx.fillStyle = line; ctx.globalAlpha = .55; ctx.fill();
      ctx.globalAlpha = .9; ctx.strokeStyle = muted; ctx.lineWidth = 1; ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // trail
    ctx.beginPath();
    trail.forEach(function (p, i) { i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = accent; ctx.globalAlpha = .45; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
    // sensor rays
    var h = Math.atan2(agent.vy, agent.vx);
    (agent.rays || []).forEach(function (r) {
      var a = h + r.off;
      ctx.beginPath(); ctx.moveTo(agent.x, agent.y);
      ctx.lineTo(agent.x + Math.cos(a) * r.d, agent.y + Math.sin(a) * r.d);
      ctx.strokeStyle = r.d < RANGE ? css('--text') : muted; ctx.globalAlpha = r.d < RANGE ? .85 : .3; ctx.lineWidth = 1; ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // goal
    ctx.beginPath(); ctx.arc(goal.x, goal.y, 7, 0, 6.283); ctx.strokeStyle = accent; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(goal.x, goal.y, 2, 0, 6.283); ctx.fillStyle = accent; ctx.fill();
    // drone (triangle)
    ctx.save(); ctx.translate(agent.x, agent.y); ctx.rotate(h);
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-7, 6); ctx.lineTo(-4, 0); ctx.lineTo(-7, -6); ctx.closePath();
    ctx.fillStyle = accent; ctx.fill(); ctx.restore();
  }

  var running = true, raf;
  function loop() { if (running) { step(); draw(); } raf = requestAnimationFrame(loop); }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function (e) {
    var r = canvas.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.t = performance.now(); }
  });
  // pause when hero is off-screen to save battery
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { running = es[0].isIntersecting; }).observe(canvas);
  }
  resize();
  if (reduceMotion) { for (var k = 0; k < 120; k++) step(); draw(); document.getElementById('hero-hint').hidden = true; }
  else loop();
})();
