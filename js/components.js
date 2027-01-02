(function () {
  const FOOTER_URL = '/partials/footer.html';

  function applyLegalLabel(lang) {
    const i18n = window.LomiI18n;
    const code = i18n && i18n.getLang ? i18n.getLang(lang || 'ru') : (lang || 'ru');
    const legalText = i18n && i18n.common && i18n.common[code] && i18n.common[code].legal;

    document.querySelectorAll('#legalLink, #legal-link, .legal-link').forEach((link) => {
      if (link.getAttribute('href') === '/privacy/') {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
      if (legalText) {
        link.textContent = legalText;
      }
    });
  }

  async function mountFooter() {
    const slot = document.getElementById('site-footer-slot');
    if (!slot) return;

    try {
      const res = await fetch(FOOTER_URL, { cache: 'no-cache' });
      if (!res.ok) return;
      slot.innerHTML = await res.text();
      applyLegalLabel();
    } catch (_) {}
  }

  window.LomiComponents = {
    mountFooter,
    applyLegalLabel
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFooter);
  } else {
    mountFooter();
  }
})();
