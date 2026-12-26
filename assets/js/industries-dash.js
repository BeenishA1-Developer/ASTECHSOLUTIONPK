/* Industries dashboard: 15 SVG cards, hover details, mobile carousel. */
(() => {
  const host = document.querySelector('#ind');
  if (!host || typeof INDUSTRIES === 'undefined') return;

  const colors = ['#7c5cfc','#8dff4a','#ffb020','#ff7ab6','#5b8cff','#6dff6a','#b7b7b7','#f5d000','#8b6cff','#ff5a3c','#7c5cfc','#8dff4a','#ffb020','#5b8cff','#ff7ab6'];
  const groups = [...new Set(INDUSTRIES.map(item => item.g))];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icons = {
    Healthcare: '<svg viewBox="0 0 88 64" aria-hidden="true"><rect x="18" y="10" width="52" height="44" rx="12" fill="rgba(255,255,255,.18)"/><path d="M44 20v24M32 32h24" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="32" r="16" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".7"/></svg>',
    'Real Estate': '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M16 34 44 12l28 22v20H16z" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 54V38h12v16" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="24" y="36" width="8" height="8" rx="1.5" fill="currentColor" opacity=".7"/></svg>',
    Education: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M12 28 44 14l32 14-32 14z" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 34v12c10 8 30 8 40 0V34" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M70 30v16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    Restaurants: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M28 12v18c0 6 4 8 4 8v16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 12v12M32 12v12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M56 12c8 0 10 8 10 14s-4 8-8 8v20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    'E-Commerce': '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M18 18h8l6 28h34l6-20H30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="38" cy="52" r="3.4" fill="currentColor"/><circle cx="60" cy="52" r="3.4" fill="currentColor"/><rect x="40" y="24" width="18" height="10" rx="2" fill="rgba(255,255,255,.2)"/></svg>',
    Retail: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M18 26h52l-4 26H22z" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4"/><path d="M24 26c0-8 6-14 20-14s20 6 20 14" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M34 38h20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    Logistics: '<svg viewBox="0 0 88 64" aria-hidden="true"><rect x="12" y="24" width="38" height="22" rx="4" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4"/><path d="M50 30h14l10 10v6H50z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="26" cy="50" r="4" fill="currentColor"/><circle cx="62" cy="50" r="4" fill="currentColor"/></svg>',
    Hospitality: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M16 46V28c8-10 20-10 28 0 8-10 20-10 28 0v18" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 46h56" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M28 28v-8h12v8" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    Finance: '<svg viewBox="0 0 88 64" aria-hidden="true"><rect x="16" y="16" width="56" height="34" rx="8" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4"/><path d="M24 40c8-12 16-4 22-10s12-2 18-8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="64" cy="22" r="3" fill="currentColor"/></svg>',
    Manufacturing: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M14 50V28l14 8V28l14 8V22h32v28z" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><rect x="50" y="32" width="8" height="8" fill="currentColor" opacity=".75"/><rect x="62" y="32" width="8" height="8" fill="currentColor" opacity=".55"/></svg>',
    'Legal & Professional': '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M44 12v40M28 52h32" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M20 24h48" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 12 40h16zM68 24l-8 16h16z" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    Fitness: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M18 32h52" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="12" y="22" width="10" height="20" rx="3" fill="currentColor"/><rect x="66" y="22" width="10" height="20" rx="3" fill="currentColor"/><rect x="24" y="26" width="8" height="12" rx="2" fill="rgba(255,255,255,.35)"/><rect x="56" y="26" width="8" height="12" rx="2" fill="rgba(255,255,255,.35)"/></svg>',
    Construction: '<svg viewBox="0 0 88 64" aria-hidden="true"><path d="M18 50h52" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M28 50V22h8v28M52 50V30h16v20" fill="rgba(255,255,255,.16)" stroke="currentColor" stroke-width="2.4"/><path d="M24 22h28l-6-8H30z" fill="currentColor" opacity=".8"/></svg>',
    'Travel & Tourism': '<svg viewBox="0 0 88 64" aria-hidden="true"><circle cx="44" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M26 32h36M44 14c6 6 6 30 0 36M44 14c-6 6-6 30 0 36" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M58 18l12-4-3 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'Salon & Beauty': '<svg viewBox="0 0 88 64" aria-hidden="true"><circle cx="34" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="54" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M28 30 20 52M60 30l8 22" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M40 40c4 6 8 6 12 0" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'
  };
  const lineChart = () => `<svg class="ind-chart" viewBox="0 0 320 118" aria-hidden="true">
    <path class="ind-gridline" d="M28 18h276M28 46h276M28 74h276M28 102h276"/>
    <path class="ind-draw" d="M28 78 C70 70, 92 42, 128 48 S188 86, 228 62 286 28, 304 34" fill="none" stroke="#5b8cff" stroke-width="2.4"/>
    <path class="ind-draw ind-draw-2" d="M28 86 C74 84, 108 78, 142 80 S206 92, 244 74 286 58, 304 64" fill="none" stroke="#ffb020" stroke-width="2.2"/>
    <path class="ind-draw ind-draw-3" d="M28 92 C80 90, 120 96, 160 88 S230 70, 268 78 292 96, 304 90" fill="none" stroke="#f472b6" stroke-width="2.2"/>
    <text class="axis" x="28" y="114">Web</text><text class="axis" x="118" y="114">Apps</text><text class="axis" x="198" y="114">AI</text><text class="axis" x="268" y="114">Growth</text>
  </svg>
  <div class="ind-legend"><span><i style="background:#5b8cff"></i>Web</span><span><i style="background:#ffb020"></i>Apps</span><span><i style="background:#f472b6"></i>AI</span></div>`;
  const sparkCard = () => `<svg class="ind-chart" viewBox="0 0 280 118" aria-hidden="true">
    <defs><linearGradient id="indSparkFill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#22c55e"/><stop offset="1" stop-color="#22c55e" stop-opacity="0"/></linearGradient></defs>
    <path class="ind-gridline" d="M18 22h246M18 50h246M18 78h246"/>
    <path class="ind-spark-fill" d="M18 86 C48 80, 70 74, 96 70 S140 78, 168 58 214 34, 264 28 L264 104 L18 104 Z" fill="url(#indSparkFill)"/>
    <path class="ind-draw" d="M18 86 C48 80, 70 74, 96 70 S140 78, 168 58 214 34, 264 28" fill="none" stroke="#22c55e" stroke-width="2.6"/>
    <circle cx="264" cy="28" r="4" fill="#22c55e"/>
  </svg>`;
  const radar = () => {
    const cx = 140, cy = 140, r = 92;
    const axes = groups;
    const pts = axes.map((g, i) => {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / axes.length);
      const count = INDUSTRIES.filter(item => item.g === g).length;
      const rr = 38 + count * 14;
      return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, cx + Math.cos(a) * (r + 18), cy + Math.sin(a) * (r + 18), g];
    });
    const rings = [0.35, 0.6, 0.85, 1].map(s => `<circle class="web" cx="${cx}" cy="${cy}" r="${r * s}"/>`).join('');
    const spokes = pts.map(p => `<line class="web" x1="${cx}" y1="${cy}" x2="${cx + (p[2] - cx) * 0.82}" y2="${cy + (p[3] - cy) * 0.82}"/>`).join('');
    const labels = pts.map(p => `<text class="label" x="${p[2]}" y="${p[3]}" text-anchor="middle">${p[4]}</text>`).join('');
    const poly = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const dots = pts.map(p => `<circle class="dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2"/>`).join('');
    return `<svg class="ind-radar" viewBox="0 0 280 280" role="img" aria-label="Industry coverage by group">${rings}${spokes}<polygon class="area" points="${poly}"/>${dots}${labels}</svg>`;
  };

  const groupCounts = groups.map(g => [g, INDUSTRIES.filter(item => item.g === g).length]);
  host.innerHTML = `
    <div class="ind-board">
      <div class="ind-metrics">
        <article class="ind-metric">
          <div>
            <p class="ind-kicker">Industries served</p>
            <b><span data-ind-count="${INDUSTRIES.length}">0</span><span class="ind-up">↑ 15</span></b>
            <p class="ind-note">Digital solutions shaped around each sector</p>
          </div>
          ${sparkCard()}
        </article>
        <article class="ind-metric">
          <div>
            <p class="ind-kicker">Services &amp; solutions</p>
            <b><span data-ind-count="60">0</span><span class="ind-up">↑ delivery</span></b>
            <p class="ind-note">Web, apps, AI and growth in one team</p>
          </div>
          <div>${lineChart()}</div>
        </article>
      </div>
      <div class="ind-main">
        <article class="ind-panel">
          <div class="ind-panel-head">
            <h3>Industries we serve</h3>
            <div class="ind-legend"><span><i style="background:#8dff4a"></i>Health</span><span><i style="background:#7c5cfc"></i>Commerce</span><span><i style="background:#ffb020"></i>Property</span><span><i style="background:#5b8cff"></i>Hospitality</span></div>
          </div>
          <div class="ind-stats">
            <div class="ind-stat"><span>Happy clients</span><b>99%</b><small>Long-term delivery partners</small></div>
            <div class="ind-stat"><span>Countries served</span><b>6</b><small>Remote-ready collaboration</small></div>
            <div class="ind-stat"><span>Core services</span><b>9</b><small>From idea to launch support</small></div>
          </div>
          <div class="ind-carousel">
            <button class="ind-arrow ind-arrow-prev" type="button" aria-label="Previous industries">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="ind-grid" id="indGrid">
              ${INDUSTRIES.map((item, i) => {
                const color = colors[i % colors.length];
                const ink = ['#8dff4a','#6dff6a','#f5d000','#b7b7b7'].includes(color) ? '#173016' : '#fff';
                return `<button class="ind-tile" type="button" style="--tile:${color};--tile-ink:${ink};--i:${i}" data-group="${item.g}" data-name="${item.n}" data-detail="${item.d}" data-focus="${item.f}" aria-expanded="false">
                  <span class="ind-tile-top"><i>▣</i>${item.n}</span>
                  <span class="ind-tile-art">${icons[item.n] || icons.Healthcare}</span>
                  <span><span class="ind-tile-num">${String(i + 1).padStart(2,'0')}</span><span class="ind-tile-meta">${item.g}</span></span>
                  <span class="ind-tile-detail"><strong>${item.n}</strong><p>${item.d}</p><small>${item.f}</small></span>
                </button>`;
              }).join('')}
            </div>
            <button class="ind-arrow ind-arrow-next" type="button" aria-label="Next industries">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </article>
        <aside class="ind-panel">
          <div class="ind-panel-head"><h3>Coverage</h3><span class="ind-kicker">By group</span></div>
          <div class="ind-radar-wrap">${radar()}</div>
          <div class="ind-cover">
            <div><p class="ind-kicker">Groups</p><b class="ind-stat">${groups.length}</b></div>
            <div><p class="ind-kicker">Industries</p><b class="ind-stat">${INDUSTRIES.length}</b></div>
          </div>
          <div class="ind-groups">
            ${groupCounts.map(([g, n]) => `<div class="ind-group"><span>${g}</span><b>${n}</b></div>`).join('')}
          </div>
          <div class="ind-live" id="indLive">
            <span>Hover a card</span>
            <strong>Industry detail</strong>
            <p>Move across a tile to see what we build for that industry.</p>
          </div>
        </aside>
      </div>
    </div>`;

  const section = host.closest('.industry-dash');
  const live = host.querySelector('#indLive');
  const grid = host.querySelector('#indGrid');
  const tiles = [...host.querySelectorAll('.ind-tile')];
  const setLive = (tile) => {
    if (!live || !tile) return;
    live.innerHTML = `<span>${tile.dataset.group}</span><strong>${tile.dataset.name}</strong><p>${tile.dataset.detail}</p>`;
  };
  const closeTiles = () => tiles.forEach(tile => { tile.classList.remove('is-open'); tile.setAttribute('aria-expanded', 'false'); });

  tiles.forEach(tile => {
    const openTile = () => {
      closeTiles();
      tile.classList.add('is-open');
      tile.setAttribute('aria-expanded', 'true');
      setLive(tile);
    };
    tile.addEventListener('pointerenter', () => {
      if (matchMedia('(hover:hover)').matches) openTile();
      else setLive(tile);
    });
    tile.addEventListener('focus', openTile);
    tile.addEventListener('click', () => {
      const open = tile.classList.contains('is-open');
      if (open && !matchMedia('(hover:hover)').matches) {
        closeTiles();
        return;
      }
      openTile();
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.ind-tile')) closeTiles();
  });

  const scrollByCard = (dir) => {
    const card = grid.querySelector('.ind-tile');
    if (!card) return;
    const gap = 12;
    grid.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  host.querySelector('.ind-arrow-prev')?.addEventListener('click', () => scrollByCard(-1));
  host.querySelector('.ind-arrow-next')?.addEventListener('click', () => scrollByCard(1));

  const countUp = () => {
    host.querySelectorAll('[data-ind-count]').forEach(el => {
      const end = +el.dataset.indCount;
      if (reduceMotion) { el.textContent = end; return; }
      const start = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - start) / 900);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    section && section.classList.add('is-in');
    countUp();
  };
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    reveal();
    observer.disconnect();
  }, { threshold: 0.01, rootMargin: '0px 0px -8% 0px' });
  observer.observe(section || host);
  if (section && section.getBoundingClientRect().top < innerHeight && section.getBoundingClientRect().bottom > 0) reveal();
})();
