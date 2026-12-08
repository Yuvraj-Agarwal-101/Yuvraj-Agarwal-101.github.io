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
    if (p.images) {
      card.classList.add('has-media');
      var shots = p.images.map(function (src, i) {
        var im = el('img'); im.src = src; im.alt = p.title + ', image ' + (i + 1); im.loading = 'lazy'; im.hidden = i > 0;
        media.appendChild(im); return im;
      });
      var dots = el('div', 'dots');
      shots.forEach(function (_, i) {
        var b = el('button', i ? null : 'on'); b.type = 'button'; b.setAttribute('aria-label', 'Show image ' + (i + 1));
        b.addEventListener('click', function () {
          shots.forEach(function (s, k) { s.hidden = k !== i; dots.children[k].className = k === i ? 'on' : ''; });
        });
        dots.appendChild(b);
      });
      media.appendChild(dots);
    } else if (p.image) {
      card.classList.add('has-media');
      var isVideo = /\.(mp4|webm)$/i.test(p.image);
      var m = el(isVideo ? 'video' : 'img');
      if (isVideo) {
        m.muted = true; m.loop = true; m.playsInline = true; m.controls = true; m.preload = 'none';
        m.poster = p.image.replace(/\.\w+$/, '.jpg'); m.setAttribute('aria-label', p.title + ' video');
      } else { m.alt = p.title; m.loading = 'lazy'; }
      m.src = p.image;
      media.appendChild(m);
      if (p.note) media.appendChild(el('span', 'note', p.note));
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
  // ---------- Spotlight carousel: the centred card is lit, the rest recede ----------
  var cards = [].slice.call(grid.children), current = -1, onScreen = false;
  var pager = document.getElementById('pager'), count = document.getElementById('count');
  cards.forEach(function (c, i) {
    var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show ' + c.querySelector('h3').textContent);
    b.addEventListener('click', function () { go(i); }); pager.appendChild(b);
    // clicking a dimmed card brings it into the spotlight
    c.addEventListener('click', function (e) { if (i !== current) { e.preventDefault(); go(i); } }, true);
  });
  function go(i) {
    var c = cards[(i + cards.length) % cards.length];
    grid.scrollTo({ left: c.offsetLeft - (grid.clientWidth - c.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    spotlight((i + cards.length) % cards.length);
  }
  function playActive() {
    cards.forEach(function (c, i) {
      var v = c.querySelector('video'); if (!v) return;
      if (i === current && onScreen && !reduceMotion) { var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
  }
  function spotlight(i) {
    if (i === current) return;
    current = i;
    cards.forEach(function (c, k) { c.classList.toggle('active', k === i); pager.children[k].className = k === i ? 'on' : ''; });
    count.textContent = (i + 1) + ' / ' + cards.length;
    playActive();
  }
  var settle;
  grid.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(function () {
      var mid = grid.scrollLeft + grid.clientWidth / 2, best = 0, dist = Infinity;
      cards.forEach(function (c, k) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = k; } });
      spotlight(best);
    }, 90);
  }, { passive: true });
  grid.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(current + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  document.getElementById('prev').addEventListener('click', function () { go(current - 1); });
  document.getElementById('next').addEventListener('click', function () { go(current + 1); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { onScreen = es[0].intersectionRatio >= 0.35; playActive(); }, { threshold: [0, 0.35] }).observe(grid);
  }
  spotlight(0);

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
  var words = ['drone swarms', 'flight controllers', 'underwater robots'], w = 0;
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
})();
