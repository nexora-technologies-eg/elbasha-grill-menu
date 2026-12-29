/* مشويات الباشا – EL BASHA GRILL — PWA Install Module
 * Powers the centered "تثبيت الابليكيشن" button placed right under the logo & slogan.
 * Supports:
 * - Android / Chrome / Edge / Samsung Internet / Desktop (native beforeinstallprompt)
 * - iPhone & iPad (iOS Safari / Chrome) with clear step-by-step Add to Home Screen guide
 * - Automatically hides when already running as an installed app
 */
(function () {
  'use strict';

  var deferredPrompt = null;
  var installBtn = null;
  var modal = null;

  function isStandalone() {
    return (
      (window.matchMedia && (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches
      )) ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isIOSSafari() {
    var ua = navigator.userAgent || '';
    return isIOS() && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  }

  function isAndroid() {
    return /Android/i.test(navigator.userAgent || '');
  }

  function buildSteps() {
    if (isIOS()) {
      return {
        badge: 'آيفون / iPad',
        steps: [
          'اضغط على زر المشاركة <strong>Share</strong> أسفل الشاشة <span class="pwa-ico-inline" aria-hidden="true">↑</span> (المربع اللي طالع منه سهم لفوق).',
          'انزل لتحت في القائمة واختر <strong>إضافة إلى الشاشة الرئيسية</strong> (Add to Home Screen).',
          'اضغط <strong>إضافة (Add)</strong> من فوق، وهتلاقي أيقونة مشويات الباشا على تليفونك زي أي أبليكيشن.'
        ],
        note: isIOSSafari()
          ? 'بعد التثبيت هتقدر تفتح المنيو بضغطة واحدة وبشاشة كاملة.'
          : 'ملحوظة للآيفون: لو مش لاقي خيار «إضافة إلى الشاشة الرئيسية»، افتح الرابط في متصفح Safari الأول.'
      };
    }
    if (isAndroid()) {
      return {
        badge: 'أندرويد',
        steps: [
          'اضغط على قائمة المتصفح (الثلاث نقاط <strong>⋮</strong> في الأعلى أو الأسفل).',
          'اختر <strong>تثبيت التطبيق</strong> (Install app) أو <strong>إضافة إلى الشاشة الرئيسية</strong> (Add to Home screen).',
          'أكّد التثبيت وهتظهر أيقونة مشويات الباشا على شاشة موبايلك فوراً.'
        ],
        note: 'لو ظهرلك إشعار التثبيت المباشر من المتصفح، اضغط «تثبيت» على طول.'
      };
    }
    return {
      badge: 'كمبيوتر / متصفح',
      steps: [
        'اضغط على أيقونة التثبيت الموجودة في شريط العنوان أعلى المتصفح (أو افتح قائمة المتصفح <strong>⋮</strong>).',
        'اختر <strong>تثبيت مشويات الباشا</strong> (Install app) أو <strong>إضافة إلى الشاشة الرئيسية</strong>.',
        'أكّد التثبيت لتفتح المنيو مباشرة في نافذة مستقلة.'
      ],
      note: 'على الموبايل: يعمل على أندرويد وآيفون بخطوات بسيطة.'
    };
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'pwa-modal';
    modal.id = 'pwaModal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = [
      '<div class="pwa-backdrop" data-pwa-close></div>',
      '<div class="pwa-card" role="dialog" aria-modal="true" aria-labelledby="pwaTitle">',
      '  <div class="pwa-weave" aria-hidden="true"></div>',
      '  <div class="pwa-card-inner">',
      '    <div class="pwa-head">',
      '      <img src="assets/icons/apple-touch-icon.png" alt="مشويات الباشا" class="pwa-app-icon">',
      '      <div>',
      '        <span class="pwa-os-badge" id="pwaBadge"></span>',
      '        <h3 id="pwaTitle">تثبيت أبليكيشن الباشا</h3>',
      '      </div>',
      '    </div>',
      '    <p class="pwa-sub">افتح منيو مشويات الباشا من شاشة تليفونك مباشرة كأنه أبليكيشن حقيقي — أسرع ومن غير ما تدور على الرابط كل مرة.</p>',
      '    <ol class="pwa-steps" id="pwaSteps"></ol>',
      '    <p class="pwa-note" id="pwaNote"></p>',
      '    <div class="pwa-actions">',
      '      <button type="button" class="pwa-ok" data-pwa-close>تمام، فهمت</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-pwa-close')) {
        closeModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
    document.body.appendChild(modal);
    return modal;
  }

  function openModal() {
    ensureModal();
    var info = buildSteps();
    document.getElementById('pwaBadge').textContent = info.badge;
    document.getElementById('pwaSteps').innerHTML = info.steps.map(function (s) {
      return '<li>' + s + '</li>';
    }).join('');
    document.getElementById('pwaNote').textContent = info.note;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('noscroll');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('drawer')?.classList.contains('open')) {
      document.body.classList.remove('noscroll');
    }
  }

  function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted' && installBtn) {
          installBtn.hidden = true;
        }
        deferredPrompt = null;
      }).catch(function () {
        deferredPrompt = null;
        openModal();
      });
      return;
    }
    openModal();
  }

  function init() {
    installBtn = document.getElementById('installAppBtn');
    if (!installBtn) return;

    if (isStandalone()) {
      installBtn.hidden = true;
      return;
    }

    installBtn.hidden = false;
    installBtn.addEventListener('click', handleInstallClick);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn && !isStandalone()) {
      installBtn.hidden = false;
      installBtn.classList.add('ready');
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (installBtn) installBtn.hidden = true;
    closeModal();
    if (typeof window.__toast === 'function') {
      window.__toast('تم تثبيت أبليكيشن مشويات الباشا بنجاح ✓');
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
