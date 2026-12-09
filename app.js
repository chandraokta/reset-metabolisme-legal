(function () {
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  var metaDescription = document.querySelector('meta[name="description"]');

  var titles = {
    en: 'Metabolic Reset: Weight Loss — Android APK',
    id: 'Metabolic Reset: Weight Loss — APK Android'
  };
  var descriptions = {
    en: 'Download the Metabolic Reset Android APK. Weight loss through fasting, food order, circadian rhythm, and labs — not calorie counting.',
    id: 'Unduh APK Android Metabolic Reset. Turun berat lewat puasa, urutan makan, ritme sirkadian, dan lab — bukan hitung kalori.'
  };

  if (/(FBAN|FBAV|Instagram|Line|WhatsApp|Twitter)/i.test(navigator.userAgent)) {
    document.querySelectorAll('[data-inapp-note]').forEach(function (el) {
      el.hidden = false;
    });
  }

  function apply(lang, persist) {
    if (lang !== 'en' && lang !== 'id') lang = 'en';
    root.dataset.lang = lang;
    root.lang = lang;

    document.querySelectorAll('[data-en]').forEach(function (el) {
      var value = el.dataset[lang];
      if (value) el.textContent = value;
    });

    document.querySelectorAll('img[data-en-src]').forEach(function (img) {
      var src = img.dataset[lang + 'Src'];
      if (src) img.src = src;
      var alt = img.dataset[lang + 'Alt'];
      if (alt) img.alt = alt;
    });

    document.title = titles[lang];
    if (metaDescription) metaDescription.setAttribute('content', descriptions[lang]);

    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.setLang === lang ? 'true' : 'false');
    });

    if (persist) {
      try { localStorage.setItem('rm_site_lang', lang); } catch (e) {}
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.dataset.setLang, true);
    });
  });

  apply(root.dataset.lang || 'en', false);
})();
