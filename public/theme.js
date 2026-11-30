// Carregado de forma bloqueante no <head> para evitar flash de tema (US-05.AC-3).
// Arquivo externo (não inline) para respeitar a CSP script-src 'self'.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var theme = saved === 'light' || saved === 'dark'
    ? saved
    : (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.dataset.theme = theme;
  root.classList.add('js');
})();
