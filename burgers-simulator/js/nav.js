// nav.js — injects navbar and sets active link
(function(){
  function buildNav(activePage, depth){
    const pre = depth === 1 ? '../' : '';
    return `
<nav class="navbar">
  <a class="navbar-logo" href="${pre}index.html">
    <svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" class="navbar-logo-icon">
      <circle cx="18" cy="18" r="5" fill="#f47920"/>
      <ellipse cx="18" cy="18" rx="16" ry="6" stroke="#00d4ff" stroke-width="1.8" fill="none"/>
      <ellipse cx="18" cy="18" rx="16" ry="6" stroke="#f47920" stroke-width="1.4" fill="none" transform="rotate(60 18 18)" opacity=".7"/>
      <ellipse cx="18" cy="18" rx="16" ry="6" stroke="#f47920" stroke-width="1.4" fill="none" transform="rotate(120 18 18)" opacity=".5"/>
    </svg>
    <span class="navbar-logo-text">BÜRGÜERS</span>
  </a>
  <ul class="navbar-links">
    <li><a href="${pre}index.html" class="${activePage==='inicio'?'active':''}">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9.75L12 3l9 6.75V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.75z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 21V12h6v9"/></svg>
      INICIO
    </a></li>
    <li><a href="${pre}pages/tutorial.html" class="${activePage==='tutorial'?'active':''}">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
      TUTORIAL
    </a></li>
    <li><a href="${pre}pages/simulacion.html" class="${activePage==='simulacion'?'active':''}">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l-1.15 2.65A9 9 0 0112 19.5c-1.73 0-3.35-.49-4.75-1.35L5 14.5"/></svg>
      SIMULACIÓN
    </a></li>
    <li><a href="${pre}pages/grafica.html" class="${activePage==='grafica'?'active':''}">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>
      GRÁFICA
    </a></li>
    <li><a href="${pre}pages/documentacion.html" class="${activePage==='documentacion'?'active':''}">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>
      DOCUMENTACIÓN
    </a></li>
  </ul>
</nav>`;
  }

  // Auto-inject if placeholder found
  const placeholder = document.getElementById('navbar-placeholder');
  if(placeholder){
    const page = placeholder.dataset.page || 'inicio';
    const depth = parseInt(placeholder.dataset.depth || '0');
    placeholder.outerHTML = buildNav(page, depth);
  }

  window.buildNav = buildNav;
})();
