// Shared navigation component
// Include with: <script src="nav.js"></script><nav id="site-nav"></nav>
(function() {
  const pages = [
    {href: 'index.html', label: 'Atlas'},
    {href: 'context.html', label: 'Context'},
    {href: 'data.html', label: 'Data & Downloads'},
    {href: 'research.html', label: 'Essay Guide'},
    {href: 'video.html', label: 'Video Response'},
  ];
  const current = location.pathname.split('/').pop() || 'index.html';
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  nav.style.cssText = 'padding:1rem 0;border-bottom:1px solid #ddd;margin-bottom:2rem;font-size:.9rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem';
  const leftLinks = pages.map(p => {
    const isActive = current === p.href;
    return `<a href="${p.href}" style="color:${isActive ? '#8b4513' : '#2d5a27'};margin-right:1.5rem;text-decoration:none;border-bottom:1px solid ${isActive ? '#8b4513' : '#2d5a27'};font-weight:${isActive ? 'bold' : 'normal'}">${p.label}</a>`;
  }).join('');
  const ecosystemLinks = `<span style="font-size:.8rem;color:#666"><a href="https://versed.page" target="_blank" rel="noopener" style="color:#2d5a27;border-bottom:1px dotted #2d5a27;margin-right:.8rem">Versed Library &nearr;</a><a href="https://adab.studio" target="_blank" rel="noopener" style="color:#8b4513;border-bottom:1px dotted #8b4513">Adab Studio &nearr;</a></span>`;
  nav.innerHTML = `<div>${leftLinks}</div>${ecosystemLinks}`;
})();
