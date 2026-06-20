/* Software Mágico — alternância de tema (claro/escuro) + persistência.
   O tema é aplicado sem flash por um script inline no <head>; aqui só
   tratamos o clique no botão e a sincronização do ícone. */
(function () {
  const KEY = 'sm-theme';
  const cur = () => document.documentElement.getAttribute('data-theme') || 'light';
  function sync() {
    const dark = cur() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
      b.innerHTML = `<svg class="ico"><use href="#i-${dark ? 'sun' : 'moon'}"/></svg>`;
      b.setAttribute('aria-label', dark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
      b.title = dark ? 'Tema claro' : 'Tema escuro';
    });
  }
  function apply(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    sync();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-theme-toggle]');
    if (!b) return;
    apply(cur() === 'dark' ? 'light' : 'dark');
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
  window.__setTheme = apply;
})();
