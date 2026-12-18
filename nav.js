/*
 * Nav discreto no canto superior direito de todas as páginas
 * (Início · Vozes · Notas · Avisos · Tutorial).
 *
 * Fica em position:absolute, sem fundo: não ocupa espaço no layout, então não
 * muda a altura de nenhuma página (a home é planejada para 1920x1080). Ele cabe
 * no respiro de cima das páginas e rola junto com elas.
 *
 * Uso: <script src="nav.js"></script> antes de </body>.
 */
(function () {
  var script = document.currentScript;
  // Raiz do site = pasta onde está este nav.js (funciona em qualquer subpasta).
  var root = script ? new URL('.', script.src).href : '/';

  var links = [
    { label: 'Início', href: 'home', match: ['', 'home', 'home.html', 'index.html'] },
    { label: 'Vozes', href: 'voices', match: ['voices', 'voices.html', 'vozes', 'vozes.html'] },
    { label: 'Notas', href: 'versions', match: ['versions', 'versions.html'] },
    { label: 'Avisos', href: 'notices', match: ['notices', 'notices.html', 'avisos', 'avisos.html'] },
    { label: 'Tutorial', href: 'tutorial', match: ['tutorial', 'tutorial.html'] },
  ];

  // Página atual: primeiro trecho do caminho depois da raiz do site.
  var rootPath = new URL(root).pathname;
  var rest = location.pathname.indexOf(rootPath) === 0
    ? location.pathname.slice(rootPath.length)
    : location.pathname.replace(/^\//, '');
  var current = rest.split('/')[0];

  var style = document.createElement('style');
  style.textContent =
    '.site-nav{position:absolute;top:0;left:0;right:0;z-index:50;display:flex;' +
    'justify-content:flex-end;align-items:center;gap:6px;padding:10px 18px 0;' +
    'font:500 12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;' +
    'letter-spacing:.02em;pointer-events:none}' +
    '.site-nav a{pointer-events:auto;color:#6b7280;text-decoration:none;padding:2px 6px;' +
    'border-radius:4px;transition:color .15s ease}' +
    '.site-nav a:hover{color:#d1d5db}' +
    '.site-nav a.is-current{color:#e5e7eb}' +
    '.site-nav a:focus-visible{outline:2px solid #3b82f6;outline-offset:1px}' +
    '.site-nav span{color:#374151;user-select:none}';
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Navegação do site');
  links.forEach(function (item, i) {
    if (i > 0) {
      var sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      nav.appendChild(sep);
    }
    var a = document.createElement('a');
    a.href = root + item.href;
    a.textContent = item.label;
    if (item.match.indexOf(current) !== -1) {
      a.className = 'is-current';
      a.setAttribute('aria-current', 'page');
    }
    nav.appendChild(a);
  });
  document.body.insertBefore(nav, document.body.firstChild);
})();
