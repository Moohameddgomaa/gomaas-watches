(function () {
  'use strict';

  var WATCHES = [
    { id: 'aurum-classic', cat: 'men', name: 'Aurum Classic', line: 'Signature dress watch', img: 'men-aurum-classic', desc: 'A warm gold case, ivory dial, and polished markers for timeless formal presence.', tags: ['Gold case', 'Ivory dial', 'Dress watch'] },
    { id: 'olive-prestige', cat: 'men', name: 'Olive Prestige', line: 'Deep olive dial', img: 'men-olive-prestige', desc: 'A refined olive face with brushed steel depth and a tailored bracelet finish.', tags: ['Olive dial', 'Brushed steel', 'Bracelet'] },
    { id: 'noir-chronograph', cat: 'men', name: 'Noir Chronograph', line: 'Charcoal chronograph', img: 'men-noir-chrono', desc: 'A dark, architectural chronograph built for sharp suits and late appointments.', tags: ['Charcoal', 'Chronograph', 'Evening'] },
    { id: 'sandstone-royal', cat: 'men', name: 'Sandstone Royal', line: 'Sandstone texture', img: 'men-sandstone-royal', desc: 'Soft beige tones meet warm gold indices for an elegant daytime statement.', tags: ['Sandstone dial', 'Gold indices', 'Daytime'] },
    { id: 'emerald-sport', cat: 'men', name: 'Emerald Sport', line: 'Refined sport case', img: 'men-emerald-sport', desc: 'Clean athletic lines, luminous accents, and a rich green dial with polished restraint.', tags: ['Green dial', 'Sport case', 'Luminous'] },
    { id: 'rose-elegance', cat: 'women', name: 'Rose Elegance', line: 'Rose polished finish', img: 'women-rose-elegance', desc: 'A delicate rose-toned profile with a luminous dial and jewelry-inspired bracelet.', tags: ['Rose finish', 'Luminous dial', 'Bracelet'] },
    { id: 'ivory-pearl', cat: 'women', name: 'Ivory Pearl', line: 'Pearl ivory dial', img: 'women-ivory-pearl', desc: 'A soft ivory face, slender hands, and a refined case made for graceful occasions.', tags: ['Ivory dial', 'Slender hands', 'Occasion'] },
    { id: 'olive-muse', cat: 'women', name: 'Olive Muse', line: 'Olive evening tone', img: 'women-olive-muse', desc: 'Deep olive sophistication with warm gold details and a graceful slim silhouette.', tags: ['Olive dial', 'Gold details', 'Slim case'] },
    { id: 'golden-luna', cat: 'women', name: 'Golden Luna', line: 'Golden bracelet', img: 'women-golden-luna', desc: 'A moonlit gold finish with a clean dial and a bracelet that catches warm light.', tags: ['Gold finish', 'Clean dial', 'Bracelet'] },
    { id: 'diamond-veil', cat: 'women', name: 'Diamond Veil', line: 'Crystal-set dial', img: 'women-diamond-veil', desc: 'A radiant dress watch with refined sparkle, polished edges, and a veil-light profile.', tags: ['Crystal-set', 'Polished edges', 'Dress watch'] }
  ];
  var FEATURED = ['aurum-classic', 'golden-luna', 'emerald-sport', 'diamond-veil'];
  var PROMISES = [
    ['Sapphire Glass', 'Clear, resilient crystal selected for everyday polish and lasting dial clarity.'],
    ['Premium Materials', 'Warm gold finishes, polished steel, and textured dials built for close inspection.'],
    ['Elegant Design', 'Balanced proportions and restrained detailing for formal and modern wardrobes.'],
    ['Worldwide Luxury Feel', 'A cosmopolitan presence shaped for private dinners, travel, and landmark moments.']
  ];
  var DAYS = ['Today', 'Tomorrow', 'This weekend', 'Next week'];

  var screens = document.getElementById('screens');
  var sheet = document.getElementById('sheet');
  var backdrop = document.getElementById('backdrop');
  var toastEl = document.getElementById('toast');
  var badge = document.getElementById('badge');
  var tabs = document.querySelectorAll('.tab');

  /* state: kept in this browser tab only */
  var store = { favs: [], reqs: [] };
  try {
    var saved = JSON.parse(sessionStorage.getItem('gomaas-watches-demo') || 'null');
    if (saved && Array.isArray(saved.favs) && Array.isArray(saved.reqs)) store = saved;
  } catch (e) { /* storage unavailable: keep in memory */ }
  function persist() { try { sessionStorage.setItem('gomaas-watches-demo', JSON.stringify(store)); } catch (e) { /* ignore */ } }

  function byId(id) { for (var i = 0; i < WATCHES.length; i++) if (WATCHES[i].id === id) return WATCHES[i]; return null; }
  function isFav(id) { return store.favs.indexOf(id) !== -1; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function img(name, alt, w, h) { return '<img src="images/' + name + '.webp" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" decoding="async">'; }

  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.400-7.500-10A4.300 4.300 0 0 1 12 7.400 4.300 4.300 0 0 1 19.500 10c0 5.600-7.500 10-7.500 10z"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

  function card(w) {
    return '<a class="card" href="#/watch/' + w.id + '">' +
      '<div class="card-img">' + img(w.img, w.name + ' watch', 900, 1117) + '</div>' +
      '<div class="card-body"><p class="eyebrow">' + w.line + '</p><h3>' + w.name + '</h3></div>' +
      '<button class="heart' + (isFav(w.id) ? ' is-on' : '') + '" data-fav="' + w.id + '" aria-label="' + (isFav(w.id) ? 'Remove ' : 'Save ') + w.name + (isFav(w.id) ? ' from saved' : ' to saved') + '" aria-pressed="' + isFav(w.id) + '">' + HEART + '</button>' +
      '</a>';
  }

  /* ---------- Screens ---------- */
  var views = {
    home: function () {
      var feat = FEATURED.map(function (id) { return card(byId(id)); }).join('');
      return '<div class="screen">' +
        '<div class="topbar">' + img('logo', '', 34, 35) + '<b>Gomaa’s Watches</b></div>' +
        '<section class="hero">' + img('hero-watch', 'A gold and charcoal luxury watch', 1400, 781) +
          '<div class="hero-copy"><p class="eyebrow">Independent luxury timepieces</p><h1>Presence over noise.</h1>' +
          '<p>Warm metals, poised dials, and detail that makes time feel ceremonial.</p>' +
          '<div class="hero-actions"><a class="btn" href="#/shop/men">Men</a><a class="btn btn-ghost" href="#/shop/women">Women</a></div></div></section>' +
        '<div class="section-head"><h2>Featured</h2><a href="#/shop">See all</a></div>' +
        '<div class="rail">' + feat + '</div>' +
        '<div class="section-head"><h2>Collections</h2></div>' +
        '<div class="tiles"><a class="tile" href="#/shop/men">' + img('men-collection', 'Men’s collection', 1400, 781) + '<span>Men</span></a>' +
        '<a class="tile" href="#/shop/women">' + img('women-collection', 'Women’s collection', 1400, 781) + '<span>Women</span></a></div>' +
        '<section class="teaser"><p class="eyebrow">Gomaa’s Atelier</p><h2>Precision with a quiet, unmistakable signature.</h2>' +
        '<p>Every watch is designed around balance: a confident silhouette and materials chosen for lasting polish.</p>' +
        '<a class="btn" href="#/craft">Discover the craft</a></section></div>';
    },

    shop: function (cat) {
      var list = WATCHES.filter(function (w) { return !cat || w.cat === cat; });
      function seg(key, label) { return '<a href="#/shop' + (key ? '/' + key : '') + '"' + ((cat || '') === key ? ' class="is-on" aria-current="true"' : '') + '>' + label + '</a>'; }
      return '<div class="screen"><h1 class="page-title">Shop</h1>' +
        '<nav class="seg" aria-label="Collection">' + seg('', 'All') + seg('men', 'Men') + seg('women', 'Women') + '</nav>' +
        '<div class="grid">' + list.map(card).join('') + '</div></div>';
    },

    watch: function (id) {
      var w = byId(id);
      if (!w) return views.shop();
      var on = isFav(w.id);
      return '<div class="screen">' +
        '<div class="detail-img">' + img(w.img, w.name + ' watch', 900, 1035) +
          '<button class="round-btn back" data-back aria-label="Back">' + BACK + '</button>' +
          '<button class="round-btn heart-btn' + (on ? ' is-on' : '') + '" data-fav="' + w.id + '" aria-label="' + (on ? 'Remove from saved' : 'Save') + '" aria-pressed="' + on + '">' + HEART + '</button></div>' +
        '<div class="detail-body"><p class="eyebrow">' + (w.cat === 'men' ? 'Men’s collection' : 'Women’s collection') + ' · ' + w.line + '</p><h1>' + w.name + '</h1><p>' + w.desc + '</p>' +
        '<div class="chips">' + w.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '</div></div>' +
        '<div class="detail-actions"><button class="btn btn-wide" data-request="' + w.id + '">Request a viewing</button>' +
        '<a class="btn btn-wide btn-line" href="#/shop/' + w.cat + '">More from ' + (w.cat === 'men' ? 'Men' : 'Women') + '</a></div></div>';
    },

    saved: function () {
      var favs = store.favs.map(byId).filter(Boolean);
      var out = '<div class="screen"><h1 class="page-title">Saved</h1>';
      if (!favs.length) {
        out += '<div class="empty"><h2>Nothing saved yet</h2><p>Tap the heart on any watch to keep it here.</p><a class="btn" href="#/shop">Browse watches</a></div>';
      } else {
        out += '<div class="grid">' + favs.map(card).join('') + '</div>';
      }
      if (store.reqs.length) {
        out += '<div class="section-head"><h2>Viewing requests</h2></div><div class="req-list">' + store.reqs.map(function (r) {
          var w = byId(r.id); if (!w) return '';
          return '<a class="req" href="#/watch/' + w.id + '">' + img(w.img, '', 52, 60) + '<div><b>' + w.name + '</b><small>' + esc(r.day) + ' · for ' + esc(r.name) + '</small></div></a>';
        }).join('') + '</div><p class="credit">Demo only. These requests live in this browser tab and were not sent anywhere.</p>';
      }
      return out + '</div>';
    },

    craft: function () {
      return '<div class="screen"><h1 class="page-title">Craft</h1>' +
        '<div class="wide-img">' + img('craft', 'Close view of refined watch craft', 1400, 781) + '</div>' +
        '<div class="copy"><p class="eyebrow">Gomaa’s Atelier</p><h2>Precision with a quiet, unmistakable signature.</h2>' +
        '<p>Every Gomaa’s watch is designed around balance: a confident silhouette, refined surface transitions, and materials chosen for lasting polish.</p></div>' +
        '<div class="section-head"><h2>Four promises</h2></div>' +
        '<div class="promises">' + PROMISES.map(function (p) { return '<article class="promise"><h3>' + p[0] + '</h3><p>' + p[1] + '</p></article>'; }).join('') + '</div>' +
        '<div class="wide-img">' + img('luxury-box', 'Gomaa’s Watches gift box', 1400, 781) + '</div>' +
        '<div class="copy"><p class="eyebrow">Gift-ready experience</p><h2>Presented like the first chapter of an heirloom.</h2>' +
        '<p>Each watch arrives in a structured luxury box with soft ivory lining and warm gold details.</p></div>' +
        '<p class="credit">Demo app built by <a href="https://development.themgtechnology.com" target="_blank" rel="noopener">The Mind Gate Technology</a></p></div>';
    }
  };

  /* ---------- Router ---------- */
  var lastTab = 'home';
  function route() {
    closeSheet();
    var parts = (location.hash || '#/home').replace(/^#\/?/, '').split('/');
    var name = parts[0] || 'home';
    if (!views[name]) name = 'home';
    screens.innerHTML = views[name](parts[1]);
    screens.scrollTop = 0;
    var tab = name === 'watch' ? (lastTab === 'saved' ? 'saved' : 'shop') : name;
    if (name !== 'watch') lastTab = name;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === tab;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    updateBadge();
  }
  function updateBadge() {
    badge.hidden = !store.favs.length;
    badge.textContent = store.favs.length;
  }

  /* ---------- Interactions ---------- */
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }
  function toggleFav(id) {
    var i = store.favs.indexOf(id);
    if (i === -1) { store.favs.push(id); toast('Saved to your list'); } else { store.favs.splice(i, 1); toast('Removed from saved'); }
    persist(); updateBadge();
    var on = isFav(id);
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) {
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if ((location.hash || '').indexOf('#/saved') === 0) route();
  }

  var returnFocus = null;
  function openSheet(html) {
    returnFocus = document.activeElement;
    toastEl.hidden = true; clearTimeout(toastTimer);
    sheet.innerHTML = '<div class="grab"></div>' + html;
    sheet.hidden = false; backdrop.hidden = false;
    var f = sheet.querySelector('input, select, button'); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.hidden = true; backdrop.hidden = true; sheet.innerHTML = '';
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
  }
  function requestSheet(id) {
    var w = byId(id); if (!w) return;
    openSheet('<h2 id="sheet-title">Request a viewing</h2><p class="sub">' + w.name + ' · ' + w.line + '</p>' +
      '<form id="req-form" novalidate>' +
      '<div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" placeholder="e.g. Omar Hassan" maxlength="40" required></div>' +
      '<div class="field"><label for="f-day">Preferred day</label><select id="f-day" name="day">' + DAYS.map(function (d) { return '<option>' + d + '</option>'; }).join('') + '</select></div>' +
      '<button class="btn btn-wide" type="submit">Send request</button>' +
      '<p class="note">Demo only. Nothing is sent anywhere.</p></form>');
    document.getElementById('req-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim() || 'You';
      var day = document.getElementById('f-day').value;
      store.reqs.unshift({ id: w.id, name: name, day: day }); persist();
      sheet.innerHTML = '<div class="grab"></div><div class="done"><div class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></div>' +
        '<h2 id="sheet-title">Request received</h2><p class="sub">' + esc(w.name) + ' · ' + esc(day) + '. In the real app, our team would confirm with you.</p>' +
        '<button class="btn btn-wide" data-close>Done</button><p class="note">Demo only. Find it under Saved.</p></div>';
      var b = sheet.querySelector('[data-close]'); if (b) b.focus({ preventScroll: true });
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var fav = t.closest && t.closest('[data-fav]');
    if (fav) { e.preventDefault(); e.stopPropagation(); toggleFav(fav.getAttribute('data-fav')); return; }
    if (t.closest && t.closest('[data-back]')) { e.preventDefault(); if (history.length > 1) history.back(); else location.hash = '#/shop'; return; }
    var req = t.closest && t.closest('[data-request]');
    if (req) { requestSheet(req.getAttribute('data-request')); return; }
    if (t === backdrop || (t.closest && t.closest('[data-close]'))) closeSheet();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  window.addEventListener('hashchange', route);

  route();
})();
