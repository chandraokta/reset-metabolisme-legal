(function () {
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  var metaDescription = document.querySelector('meta[name="description"]');

  var titles = {
    en: 'Reset Metabolisme — metabolic health, not calorie counting',
    id: 'Reset Metabolisme — kesehatan metabolik, bukan hitung kalori'
  };
  var descriptions = {
    en: 'A calm, mobile-first companion for fasting, food order, circadian rhythm, labs, and the hard moments. English and Bahasa Indonesia. Android app launching soon.',
    id: 'Pendamping metabolik yang tenang untuk puasa, urutan makan, ritme sirkadian, lab, dan momen sulit. Inggris dan Indonesia. Aplikasi Android segera hadir.'
  };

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
