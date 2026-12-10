(function () {
  try {
    var stored = localStorage.getItem('bb-web-ds-tools-theme');
    var name = stored ? stored.replace(/^:/, '') : 'system';
    var scheme;
    if (name === 'nord-light' || name === 'solarized-light') {
      scheme = 'light';
    } else if (name === 'system' || !stored) {
      scheme =
        window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
    } else {
      scheme = 'dark';
    }
    document.documentElement.style.colorScheme = scheme;
  } catch (_) {
    // Ignore storage access errors in restricted browsing contexts.
  }
})();
