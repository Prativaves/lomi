(function () {
  const STORAGE_KEY = 'lomi_lang';
  const SUPPORTED = ['ka', 'en', 'ru'];

  window.LomiI18n = {
    key: STORAGE_KEY,
    supported: SUPPORTED,
    common: {
      ka: { legal: 'კონფიდენციალურობა და პირობები' },
      en: { legal: 'Privacy & Terms' },
      ru: { legal: 'Конфиденциальность и условия' }
    },
    getLang(fallback = 'ru') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && SUPPORTED.includes(saved)) return saved;
      } catch (_) {}
      return fallback;
    },
    setLang(lang) {
      const code = SUPPORTED.includes(lang) ? lang : 'ru';
      try { localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
      return code;
    }
  };
})();
