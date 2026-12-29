(function () {
  'use strict';

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STORE = window.ELBASHA_STORE;
  var DATA = STORE ? STORE.load() : { settings: {}, sections: window.MENU || [] };
  var $ = function (s) { return document.querySelector(s); };

  var CART_KEY = 'elbasha_cart_v1';
  var CUST_KEY = 'elbasha_cust_v1';
  var REG = {};       /* key -> { secId, name, size, price, label, avail } */
  var ORDER = [];     /* keys in menu order */
  var cart = {};      /* key -> qty */
  var qtyEls = {};    /* key -> [elements] */
  var activeFilter = 'all';
  var searchQuery = '';
  var toastTimer = 0;

  function esc(s) {
    return String(s ?? '').replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  window.__toast = showToast;

  function getSettings() {
    return (DATA && DATA.settings) ? DATA.settings : {};
  }

  function getCurrency() {
    return getSettings().currency || 'جنيه';
  }

  function getWaNumber() {
    return String(getSettings().whatsapp || '201007475474').replace(/[^\d]/g, '');
  }

  function orderingEnabled() {
    return getSettings().ordering !== false;
  }

  function applySettings() {
    var s = getSettings();
    var fullBrand = (s.nameAr || 'مشويات الباشا') + (s.nameEn ? ' – ' + s.nameEn : '');
    var cur = getCurrency();

    if ($('#brandHeading')) $('#brandHeading').textContent = fullBrand;
    if ($('#footBrand')) $('#footBrand').textContent = fullBrand;
    if ($('#heroTagline')) $('#heroTagline').textContent = s.slogan || 'مشويات الباشا... أنت الباشا';
    if ($('#footClosing')) $('#footClosing').textContent = s.slogan || 'مشويات الباشا... أنت الباشا';
    if ($('#heroHint')) {
      $('#heroHint').textContent = orderingEnabled()
        ? (s.hint || 'اختر أصنافك وأرسل طلبك على واتساب مباشرة')
        : 'الطلبات الأونلاين متوقفة مؤقتاً — يمكنك تصفح المنيو';
    }
    if ($('#howtoBar')) $('#howtoBar').hidden = !orderingEnabled();

    var noticeBar = $('#noticeBar');
    if (noticeBar) {
      var nt = (s.notice || '').trim();
      noticeBar.hidden = !nt;
      if (nt) $('#noticeText').textContent = nt;
    }

    var metaEl = $('#heroMeta');
    if (metaEl) {
      var pills = [];
      if (s.address && s.address.trim()) pills.push('📍 ' + s.address.trim());
      if (s.hours && s.hours.trim()) pills.push('🕒 ' + s.hours.trim());
      metaEl.innerHTML = pills.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('');
      metaEl.hidden = !pills.length;
    }

    var footInfo = $('#footInfo');
    if (footInfo) {
      var parts = [];
      if (s.address && s.address.trim()) parts.push(s.address.trim());
      if (s.hours && s.hours.trim()) parts.push(s.hours.trim());
      footInfo.textContent = parts.join('  •  ');
      footInfo.hidden = !parts.length;
    }

    var waNum = getWaNumber();
    var phoneLabel = (s.phone && s.phone.trim()) || waNum.replace(/^2/, '');
    if ($('#footPhone')) $('#footPhone').textContent = phoneLabel;
    if ($('#waBtn')) {
      $('#waBtn').href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('مرحبا ' + (s.nameAr || 'مشويات الباشا') + '، أريد الحجز / الطلب');
    }
    if ($('#fbBtn')) {
      var fb = (s.facebook || '').trim();
      $('#fbBtn').hidden = !fb;
      if (fb) $('#fbBtn').href = fb;
    }
    if ($('#igBtn')) {
      var ig = (s.instagram || '').trim();
      $('#igBtn').hidden = !ig;
      if (ig) $('#igBtn').href = ig;
    }
    if ($('#dFine')) {
      $('#dFine').textContent = s.deliveryFeeNote || 'الإجمالي لا يشمل رسوم التوصيل (إن وجدت)';
    }

    document.querySelectorAll('.cur-lbl').forEach(function (el) { el.textContent = cur; });
  }

  /* ---------- registry & controls ---------- */
  function num(v) { return '<span class="num" data-v="' + v + '">' + v + '</span>'; }
  function parts(d) {
    return '<ul class="parts">' + d.split(' + ').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }
  function mkKey(secId, name, size) { return [secId, name, size || ''].join('|'); }
  function reg(k, secId, name, size, price, avail) {
    if (!REG[k]) ORDER.push(k);
    REG[k] = {
      secId: secId,
      name: name,
      size: size || '',
      price: Number(price) || 0,
      avail: avail !== false,
      label: size ? name + ' (' + size + ')' : name
    };
  }
  function addBtn(k, avail) {
    if (!orderingEnabled()) return '';
    if (avail === false) {
      return '<button type="button" class="btn-add" disabled>نفذ</button>';
    }
    return '<button type="button" class="btn-add" data-act="inc" data-key="' + esc(k) + '">أضف</button>';
  }
  function qtyBox(k, avail) {
    if (!orderingEnabled()) return '';
    return '<div class="qty" data-key="' + esc(k) + '">' + addBtn(k, avail) + '</div>';
  }
  function stepper(k, q) {
    var ek = esc(k);
    return '<div class="stepper"><button type="button" data-act="dec" data-key="' + ek + '" aria-label="إنقاص">−</button>' +
      '<span>' + q + '</span>' +
      '<button type="button" data-act="inc" data-key="' + ek + '" aria-label="زيادة">+</button></div>';
  }

  /* ---------- search & filter matching ---------- */
  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652]/g, '')
      .trim();
  }

  function itemMatches(sec, it, qNorm) {
    if (activeFilter === 'featured' && !it.featured && !(it.badge && /مميز|مبيع|طلب|الأكثر|باشا/.test(it.badge))) {
      return false;
    }
    if (activeFilter === 'grills' && !/trays|grills|chicken|singles|hawawshi/.test(sec.id)) {
      return false;
    }
    if (activeFilter === 'offers' && !/trays|crepe-mixes/.test(sec.id) && !(Array.isArray(it.s) && it.s.length >= 3)) {
      return false;
    }
    if (!qNorm) return true;
    var hay = normText([sec.title, it.n, it.d, it.badge, (it.s || []).map(function (x) { return x[0]; }).join(' ')].join(' '));
    return hay.indexOf(qNorm) > -1;
  }

  /* ---------- render ---------- */
  function card(sec, it, i) {
    var avail = it.avail !== false;
    var cur = esc(getCurrency());
    var h = '<article class="card reveal' + (it.featured ? ' featured' : '') + (!avail ? ' soldout' : '') + '" style="--d:' + ((i % 3) * 60) + 'ms">';
    h += '<div class="name-row"><div class="name">' + esc(it.n) + '</div></div>';

    var badges = '';
    if (it.featured) badges += '<span class="badge star">★ مميز</span>';
    if (it.badge) badges += '<span class="badge">' + esc(it.badge) + '</span>';
    if (!avail) badges += '<span class="badge sold">نفذ حالياً</span>';
    if (badges) h += '<div class="badges-wrap">' + badges + '</div>';

    if (it.d) {
      if (it.dLabel) h += '<div class="desc-label">' + esc(it.dLabel) + '</div>';
      h += it.d.indexOf(' + ') > -1 ? parts(it.d) : '<p class="desc">' + esc(it.d) + '</p>';
    }

    h += '<div class="foot">';
    if (it.s && it.s.length) {
      h += '<div class="sizes" style="--n:' + it.s.length + '" data-n="' + it.s.length + '">';
      it.s.forEach(function (x) {
        var k = mkKey(sec.id, it.n, x[0]);
        h += '<div class="size"><span class="lbl">' + esc(x[0]) + '</span><span class="val">' + num(x[1]) +
          '<small>' + cur + '</small></span>' + qtyBox(k, avail) + '</div>';
      });
      h += '</div>';
    } else {
      var k1 = mkKey(sec.id, it.n, '');
      h += '<div class="foot-row"><span class="val">' + num(it.p) + '<small>' + cur + '</small></span>' + qtyBox(k1, avail) + '</div>';
    }
    return h + '</div></article>';
  }

  function rows(sec, items) {
    var cur = esc(getCurrency());
    return '<ul class="rows reveal">' + items.map(function (it) {
      var avail = it.avail !== false;
      var k = mkKey(sec.id, it.n, '');
      return '<li class="row' + (!avail ? ' soldout' : '') + '"><span class="rn">' + esc(it.n) + '</span>' +
        (!avail ? '<span class="sold-mini">نفذ</span>' : '') +
        '<span class="dots"></span><span class="val">' + num(it.p) + '<small>' + cur + '</small></span>' + qtyBox(k, avail) + '</li>';
    }).join('') + '</ul>';
  }

  function rebuildRegistry() {
    REG = {};
    ORDER = [];
    (DATA.sections || []).forEach(function (sec) {
      if (sec.visible === false) return;
      (sec.groups || []).forEach(function (g) {
        (g.items || []).forEach(function (it) {
          var avail = it.avail !== false;
          if (Array.isArray(it.s) && it.s.length) {
            it.s.forEach(function (x) {
              reg(mkKey(sec.id, it.n, x[0]), sec.id, it.n, x[0], x[1], avail);
            });
          } else {
            reg(mkKey(sec.id, it.n, ''), sec.id, it.n, '', it.p, avail);
          }
        });
      });
    });
  }

  function render(skipRevealAnim) {
    applySettings();
    rebuildRegistry();
    qtyEls = {};

    var main = $('#menu'), track = $('#navTrack');
    var qNorm = normText(searchQuery);
    var html = '', nav = '', totalMatched = 0;

    (DATA.sections || []).forEach(function (sec) {
      if (sec.visible === false) return;
      var secHtml = '';
      var secMatched = 0;

      (sec.groups || []).forEach(function (g) {
        var matchedItems = (g.items || []).filter(function (it) { return itemMatches(sec, it, qNorm); });
        if (!matchedItems.length) return;
        secMatched += matchedItems.length;
        secHtml += '<div class="group">';
        if (g.title) secHtml += '<h3 class="reveal' + (skipRevealAnim ? ' in' : '') + '">' + esc(g.title) + '</h3>';
        if (g.kind === 'rows') {
          secHtml += rows(sec, matchedItems);
        } else {
          var n = matchedItems.length, two = (n <= 2 || n === 4) ? ' two' : '';
          secHtml += '<div class="grid' + two + '">' + matchedItems.map(function (it, i) { return card(sec, it, i); }).join('') + '</div>';
        }
        secHtml += '</div>';
      });

      if (!secMatched) return;
      totalMatched += secMatched;
      nav += '<a class="chip" href="#' + esc(sec.id) + '" data-id="' + esc(sec.id) + '">' +
        '<span>' + esc(sec.title) + '</span><span class="chip-cnt" data-cnt="' + esc(sec.id) + '" hidden>0</span></a>';

      html += '<section class="sec" id="' + esc(sec.id) + '"><div class="sec-head reveal' + (skipRevealAnim ? ' in' : '') + '"><h2>' +
        esc(sec.title) + '</h2><span class="rule"></span>';
      if (sec.note) html += '<p class="note">' + esc(sec.note) + '</p>';
      html += '</div>' + secHtml + '</section>';
    });

    if (!html) {
      html = '<div class="no-results"><h3>لا توجد نتائج مطابقة</h3>' +
        '<p>جرّب كلمة بحث مختلفة أو اعرض جميع الأصناف.</p>' +
        '<button type="button" id="resetFilterBtn">عرض كل المنيو</button></div>';
    }

    main.innerHTML = html;
    track.innerHTML = nav;

    var statusEl = $('#searchStatus');
    if (statusEl) {
      if (qNorm || activeFilter !== 'all') {
        statusEl.textContent = 'تم العثور على ' + totalMatched + ' صنف';
        statusEl.hidden = false;
      } else {
        statusEl.hidden = true;
      }
    }

    var resetBtn = $('#resetFilterBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        searchQuery = '';
        activeFilter = 'all';
        $('#searchInput').value = '';
        $('#searchClear').hidden = true;
        document.querySelectorAll('.qf-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
        });
        render(true);
      });
    }

    document.querySelectorAll('.qty').forEach(function (el) {
      var k = el.getAttribute('data-key');
      (qtyEls[k] = qtyEls[k] || []).push(el);
    });

    if (skipRevealAnim) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    } else {
      setupReveal();
    }

    Object.keys(cart).forEach(function (k) {
      if (!REG[k] || !REG[k].avail) delete cart[k];
      else renderQty(k);
    });
    refresh();
    setupNav();
  }

  /* ---------- cart & customer persistence ---------- */
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function loadCart() {
    try {
      var o = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
      Object.keys(o).forEach(function (k) {
        var q = parseInt(o[k], 10);
        if (REG[k] && REG[k].avail && q > 0) cart[k] = Math.min(99, q);
      });
    } catch (e) {}
  }
  function saveCust() {
    try {
      localStorage.setItem(CUST_KEY, JSON.stringify({
        type: getType(),
        name: $('#fName').value.trim(),
        phone: $('#fPhone').value.trim(),
        addr: $('#fAddr').value.trim()
      }));
    } catch (e) {}
  }
  function loadCust() {
    try {
      var c = JSON.parse(localStorage.getItem(CUST_KEY) || '{}');
      if (c.name) $('#fName').value = c.name;
      if (c.phone) $('#fPhone').value = c.phone;
      if (c.addr) $('#fAddr').value = c.addr;
      if (c.type) {
        var rad = document.querySelector('input[name="otype"][value="' + c.type + '"]');
        if (rad) rad.checked = true;
      }
      syncTypeFields(false);
    } catch (e) {}
  }

  function totals() {
    var c = 0, t = 0, perSec = {};
    Object.keys(cart).forEach(function (k) {
      if (!REG[k]) return;
      c += cart[k];
      t += cart[k] * REG[k].price;
      perSec[REG[k].secId] = (perSec[REG[k].secId] || 0) + cart[k];
    });
    return { c: c, t: t, perSec: perSec };
  }

  function renderQty(k) {
    var q = cart[k] || 0;
    var avail = REG[k] ? REG[k].avail : false;
    (qtyEls[k] || []).forEach(function (el) {
      el.innerHTML = q ? stepper(k, q) : addBtn(k, avail);
      var host = el.closest('.card, .row');
      if (host) host.classList.toggle('sel', !!host.querySelector('.stepper'));
    });
  }

  var bar = $('#cartbar'), drawer = $('#drawer'), lastFocus = null;
  function bump() {
    bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump');
  }

  function renderLines() {
    var ul = $('#lines'), html = '', cur = esc(getCurrency());
    ORDER.forEach(function (k) {
      var q = cart[k]; if (!q || !REG[k]) return;
      var r = REG[k], ek = esc(k);
      html += '<li class="line"><div class="l-top"><span class="l-name">' + esc(r.name) + '</span>' +
        (r.size ? '<span class="l-size">' + esc(r.size) + '</span>' : '') +
        '<span class="l-unit">(' + r.price + ' ' + cur + ' للواحدة)</span>' +
        '<button type="button" class="l-rm" data-act="rm" data-key="' + ek + '">حذف</button></div>' +
        '<div class="l-bot">' + stepper(k, q) + '<span class="l-total">' + (q * r.price) + '<small>' + cur + '</small></span></div></li>';
    });
    ul.innerHTML = html;
    var empty = !html;
    $('#emptyMsg').hidden = !empty;
    $('#orderForm').hidden = empty;
  }

  function refresh() {
    var tt = totals();
    $('#cbCount').textContent = tt.c;
    $('#cbTotal').textContent = tt.t;
    $('#dTotal').textContent = tt.t;
    if ($('#dSub')) $('#dSub').textContent = tt.c ? (tt.c + ' صنف في الطلب') : '';
    var showBar = tt.c > 0 && orderingEnabled();
    bar.classList.toggle('show', showBar);
    document.body.classList.toggle('has-cart', showBar);
    $('#sendWa').disabled = !tt.c || !orderingEnabled();
    if ($('#copyOrder')) $('#copyOrder').disabled = !tt.c;

    document.querySelectorAll('[data-cnt]').forEach(function (badge) {
      var sid = badge.getAttribute('data-cnt');
      var cnt = tt.perSec[sid] || 0;
      badge.textContent = cnt;
      badge.hidden = !cnt;
    });

    renderLines();
  }

  function setQty(k, q) {
    if (!REG[k] || !REG[k].avail || !orderingEnabled()) return;
    var prev = cart[k] || 0;
    q = Math.max(0, Math.min(99, q));
    if (q) cart[k] = q; else delete cart[k];
    saveCart();
    renderQty(k);
    refresh();
    if (q > prev) {
      bump();
      if (prev === 0) showToast('تمت الإضافة: ' + REG[k].label);
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    var k = b.getAttribute('data-key'), act = b.getAttribute('data-act');
    if (act === 'inc') setQty(k, (cart[k] || 0) + 1);
    else if (act === 'dec') setQty(k, (cart[k] || 0) - 1);
    else if (act === 'rm') setQty(k, 0);
  });

  /* ---------- drawer ---------- */
  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('noscroll');
    setTimeout(function () { $('#dClose').focus(); }, 60);
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('pwaModal')?.classList.contains('show')) {
      document.body.classList.remove('noscroll');
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('#openCart').addEventListener('click', openDrawer);
  $('#dClose').addEventListener('click', closeDrawer);
  $('#dBackdrop').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(
        drawer.querySelectorAll('button:not([disabled]), input, textarea'),
        function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function getType() {
    var r = document.querySelector('input[name="otype"]:checked');
    return r ? r.value : 'تيك أواي';
  }
  function syncTypeFields(shouldFocus) {
    var t = getType();
    var d = t === 'توصيل';
    var s = t === 'صالة';
    $('#fAddr').hidden = !d;
    $('#fTable').hidden = !s;
    $('#fTable').required = s;
    $('#fName').required = s;
    $('#fAddr').required = d;
    $('#fName').placeholder = s ? 'اسم العميل (إجباري)' : 'الاسم (اختياري)';
    if (shouldFocus) {
      if (d) $('#fAddr').focus();
      else if (s) $('#fTable').focus();
    }
    $('#err').textContent = '';
  }
  document.querySelectorAll('input[name="otype"]').forEach(function (r) {
    r.addEventListener('change', function () {
      syncTypeFields(true);
      saveCust();
    });
  });
  ['fName', 'fPhone', 'fAddr'].forEach(function (id) {
    var el = $('#' + id);
    if (el) el.addEventListener('input', saveCust);
  });

  var clearArmed = false, clearTimer = 0;
  $('#clearCart').addEventListener('click', function () {
    var btn = this;
    if (!clearArmed) {
      clearArmed = true; btn.textContent = 'اضغط مرة أخرى للتأكيد';
      clearTimer = setTimeout(function () { clearArmed = false; btn.textContent = 'تفريغ الطلب'; }, 3000);
      return;
    }
    clearTimeout(clearTimer); clearArmed = false; btn.textContent = 'تفريغ الطلب';
    Object.keys(cart).forEach(function (k) { delete cart[k]; renderQty(k); });
    saveCart(); refresh();
    showToast('تم تفريغ الطلب');
  });

  /* ---------- whatsapp message ---------- */
  function validateOrder() {
    var err = $('#err');
    var type = getType();
    if (type === 'توصيل' && !$('#fAddr').value.trim()) {
      err.textContent = 'من فضلك اكتب العنوان للتوصيل';
      $('#fAddr').focus();
      return false;
    }
    if (type === 'صالة') {
      var rawTable = $('#fTable').value.trim().replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
      if (!rawTable) {
        err.textContent = 'من فضلك اكتب رقم الطاولة';
        $('#fTable').focus();
        return false;
      }
      if (!/^\d+$/.test(rawTable) || parseInt(rawTable, 10) <= 0) {
        err.textContent = 'من فضلك اكتب رقم طاولة صحيح';
        $('#fTable').focus();
        return false;
      }
      if (!$('#fName').value.trim()) {
        err.textContent = 'من فضلك اكتب اسم العميل';
        $('#fName').focus();
        return false;
      }
    }
    err.textContent = '';
    return true;
  }

  function buildMsg() {
    var s = getSettings(), cur = getCurrency();
    var type = getType();
    var name = $('#fName').value.trim();
    var phone = $('#fPhone').value.trim();
    var table = $('#fTable').value.trim();
    var addr = $('#fAddr').value.trim();
    var note = $('#fNote').value.trim();

    var L = ['طلب جديد من منيو ' + (s.nameAr || 'مشويات الباشا'), ''];
    if (name) L.push('الاسم: ' + name);
    if (phone) L.push('الموبايل: ' + phone);
    L.push('نوع الطلب: ' + type);
    if (type === 'صالة') L.push('رقم الطاولة: ' + table);
    if (type === 'توصيل') L.push('العنوان: ' + addr);
    L.push('', 'الأصناف:');
    var i = 0;
    ORDER.forEach(function (k) {
      var q = cart[k]; if (!q || !REG[k]) return;
      i++;
      L.push(i + '- ' + REG[k].label + ' × ' + q + ' = ' + (q * REG[k].price) + ' ' + cur);
    });
    L.push('', 'الإجمالي: ' + totals().t + ' ' + cur);
    if (type === 'توصيل') L.push('(بدون رسوم التوصيل)');
    if (note) L.push('', 'ملاحظات: ' + note);
    return L.join('\n');
  }
  window.__buildMsg = buildMsg;

  $('#sendWa').addEventListener('click', function () {
    if (!totals().c || !validateOrder()) return;
    saveCust();
    var url = 'https://wa.me/' + getWaNumber() + '?text=' + encodeURIComponent(buildMsg());
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.appendChild(a); a.click(); a.remove();
  });

  if ($('#copyOrder')) {
    $('#copyOrder').addEventListener('click', function () {
      if (!totals().c) return;
      var msg = buildMsg();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(function () {
          showToast('تم نسخ تفاصيل الطلب ✓');
        }).catch(function () {
          showToast('تعذر النسخ التلقائي');
        });
      } else {
        showToast('تم تجهيز نص الطلب');
      }
    });
  }

  /* ---------- search & quick filters ---------- */
  var searchInput = $('#searchInput'), searchClear = $('#searchClear');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      if (searchClear) searchClear.hidden = !searchQuery;
      render(true);
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      searchQuery = '';
      searchInput.value = '';
      searchClear.hidden = true;
      searchInput.focus();
      render(true);
    });
  }
  document.querySelectorAll('.qf-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.qf-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      render(true);
    });
  });

  /* ---------- reveal + price count-up ---------- */
  function countUp(el) {
    var to = +el.getAttribute('data-v');
    if (reduce || !to) return;
    var t0 = performance.now(), dur = 700;
    el.textContent = '0';
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e);
      if (k < 1) requestAnimationFrame(step); else el.textContent = to;
    })(t0);
  }
  var revealIO = null;
  function setupReveal() {
    if (revealIO) revealIO.disconnect();
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('.num').forEach(countUp);
        revealIO.unobserve(en.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (e) { revealIO.observe(e); });
  }

  /* ---------- active section in nav ---------- */
  var navIO = null;
  function setupNav() {
    if (navIO) navIO.disconnect();
    var chips = {}, lockUntil = 0, current = null;
    document.querySelectorAll('.chip').forEach(function (c) { chips[c.getAttribute('data-id')] = c; });

    function activate(id) {
      if (id === current) return;
      current = id;
      Object.keys(chips).forEach(function (k) {
        var on = k === id;
        chips[k].classList.toggle('active', on);
        if (on) chips[k].setAttribute('aria-current', 'true'); else chips[k].removeAttribute('aria-current');
      });
      if (chips[id]) chips[id].scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }

    document.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        lockUntil = Date.now() + 900;
        activate(c.getAttribute('data-id'));
      });
    });

    if (!('IntersectionObserver' in window)) return;
    navIO = new IntersectionObserver(function (entries) {
      if (Date.now() < lockUntil) return;
      entries.forEach(function (en) { if (en.isIntersecting) activate(en.target.id); });
    }, { rootMargin: '-42% 0px -52% 0px' });
    document.querySelectorAll('.sec').forEach(function (s) { navIO.observe(s); });
  }

  /* ---------- scroll progress & back to top ---------- */
  function setupProgress() {
    var pbar = $('#progress'), main = $('#menu'), toTop = $('#toTop'), ticking = false;
    function update() {
      var r = main.getBoundingClientRect(), total = r.height - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      pbar.style.transform = 'scaleX(' + p + ')';
      if (toTop) toTop.classList.toggle('show', window.scrollY > 550);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    update();
  }

  /* ---------- sparks ---------- */
  function sparks(canvas, count) {
    if (!canvas || reduce || !canvas.getContext) return;
    var ctx = canvas.getContext('2d'), w = 0, h = 0, ps = [], raf = 0, visible = false;

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(init) {
      return {
        x: Math.random() * w, y: init ? Math.random() * h : h + 10,
        r: Math.random() * 1.5 + 0.5, vy: Math.random() * 0.55 + 0.25,
        ph: Math.random() * 6.28, life: init ? Math.random() * 200 : 0,
        max: 220 + Math.random() * 220, hue: 28 + Math.random() * 20
      };
    }
    function init() { size(); ps = []; for (var i = 0; i < count; i++) ps.push(make(true)); }
    function frame() {
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.y -= p.vy; p.life++;
        p.x += Math.sin(p.ph + p.life * 0.02) * 0.3;
        if (p.life > p.max || p.y < -10) { ps[i] = make(false); continue; }
        var a = Math.sin(Math.PI * p.life / p.max) * 0.85;
        ctx.beginPath();
        ctx.fillStyle = 'hsla(' + p.hue + ',100%,60%,' + a.toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    init();
    window.addEventListener('resize', function () { size(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var v = en[0].isIntersecting;
        if (v && !visible) { visible = true; raf = requestAnimationFrame(frame); }
        else if (!v) { visible = false; cancelAnimationFrame(raf); }
      }).observe(canvas);
    }
  }

  /* ---------- boot ---------- */
  loadCust();
  rebuildRegistry();
  loadCart();
  render(false);
  setupProgress();

  var small = window.matchMedia && matchMedia('(max-width: 640px)').matches;
  sparks($('#sparks-hero'), small ? 20 : 36);
  sparks($('#sparks-foot'), small ? 12 : 22);

  if (STORE && STORE.syncRemote) {
    STORE.syncRemote().then(function (res) {
      if (res && res.data) {
        DATA = res.data;
        render(true);
      }
    });
  }
})();
