/* AS Tech Solution PK — animated services bento with live SVG diagrams. */
(() => {
  const hosts = [...document.querySelectorAll('.svc-orbit')];
  if (!hosts.length) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SERVICES = [
    { key: 'web', title: 'Web Development', text: 'Fast, secure, responsive websites tailored to your goals.', points: ['Business & corporate sites', 'Landing pages & portals', 'Performance & SEO-ready builds'], wide: true },
    { key: 'mobile', title: 'Mobile App Development', text: 'Smooth iOS and Android apps from idea to launch.', points: ['Cross-platform apps', 'Native-feel interfaces', 'Store launch guidance'] },
    { key: 'ai', title: 'AI & Automation', text: 'Practical AI that saves time and effort.', points: ['AI chatbots & assistants', 'Workflow automation', 'API integrations'] },
    { key: 'ux', title: 'UI/UX Design', text: 'Clear, elegant interfaces people enjoy using.', points: ['Wireframes & prototypes', 'Design systems', 'User-flow thinking'] },
    { key: 'shop', title: 'E-Commerce Solutions', text: 'Online stores built to convert and scale.', points: ['Store setup & customization', 'Payment integration', 'Product & order management'] },
    { key: 'game', title: 'Game Development', text: 'Engaging interactive and casual games.', points: ['2D & 3D games', 'Mobile & web games', 'Rapid prototyping'] },
    { key: 'seo', title: 'SEO', text: 'Be found by customers who are searching.', points: ['Technical SEO', 'On-page optimization', 'Content strategy'], span: true },
    { key: 'market', title: 'Digital Marketing', text: 'Reach and grow the right audience.', points: ['Social media campaigns', 'Paid advertising', 'Analytics & reporting'] },
    { key: 'custom', title: 'Custom Software', text: 'Tailored systems for your operations.', points: ['Business tools & dashboards', 'Admin panels & CRMs', 'Scalable architecture'] }
  ];

  const brackets = () => '<span class="svc-c svc-c-tl" aria-hidden="true"></span><span class="svc-c svc-c-tr" aria-hidden="true"></span><span class="svc-c svc-c-bl" aria-hidden="true"></span><span class="svc-c svc-c-br" aria-hidden="true"></span>';
  const packets = (paths, uid) => reduceMotion ? '' : paths.map((d, i) => `<circle r="2.3" class="svc-pkt"><animateMotion dur="${2.1 + (i % 2) * 0.5}s" begin="${i * 0.28}s" repeatCount="indefinite" path="${d}"/></circle>`).join('');

  const diagrams = {
    web(uid) {
      const left = 'M118,78 C190,78 214,96 268,96';
      const left2 = 'M118,92 C196,92 220,118 268,118';
      const right = 'M392,96 C430,96 448,78 486,78';
      const right2 = 'M392,118 C432,118 450,132 492,132';
      return `<svg class="svc-diagram" viewBox="0 0 640 188" role="img" aria-label="Website ideas flow through AS Tech into a live product">
        <defs><radialGradient id="${uid}wg" cx="320" cy="96" r="180" gradientUnits="userSpaceOnUse"><stop stop-color="var(--sb-raise)"/><stop offset="1" stop-color="var(--sb-raise)" stop-opacity="0"/></radialGradient></defs>
        <rect width="640" height="188" fill="url(#${uid}wg)"/>
        <g>
          <rect x="22" y="28" width="96" height="70" rx="10" class="svc-node"/>
          <rect x="34" y="42" width="52" height="6" rx="3" fill="var(--sb-accent)" opacity=".8"/>
          <rect x="34" y="56" width="72" height="5" rx="2" fill="var(--sb-line-strong)"/>
          <rect x="34" y="67" width="60" height="5" rx="2" fill="var(--sb-line-strong)"/>
          <rect x="34" y="78" width="34" height="10" rx="5" fill="var(--sb-accent)"/>
          <circle cx="148" cy="48" r="11" class="svc-node"/><circle cx="168" cy="86" r="11" class="svc-node"/><circle cx="142" cy="122" r="11" class="svc-node"/>
          <path d="M118,63 L148,48 M130,78 L168,86 M118,100 L142,122" class="svc-flow svc-dash"/>
        </g>
        <path d="${left}" class="svc-flow"/><path d="${left2}" class="svc-flow svc-dash"/>
        <path d="${right}" class="svc-flow"/><path d="${right2}" class="svc-flow svc-dash"/>
        ${packets([left, left2, right, right2], uid)}
        <g transform="translate(268,78)">
          <rect x="-5" y="-5" width="130" height="58" rx="10" fill="none" stroke="var(--sb-line)" class="svc-pulse"/>
          <rect width="120" height="48" rx="8" class="svc-node"/>
          <text x="18" y="29" fill="var(--sb-ink)" font-size="13" font-weight="700" font-family="Sora,Inter,sans-serif">AS TECH</text>
        </g>
        <g class="svc-float">
          <rect x="486" y="36" width="128" height="92" rx="10" class="svc-node"/>
          <rect x="486" y="36" width="128" height="18" rx="10" fill="var(--sb-card)"/>
          <circle cx="498" cy="45" r="3" fill="#fb7185"/><circle cx="508" cy="45" r="3" fill="#fbbf24"/><circle cx="518" cy="45" r="3" fill="#34d399"/>
          <rect x="500" y="66" width="58" height="7" rx="3" fill="var(--sb-accent)" opacity=".75"/>
          <rect x="500" y="80" width="96" height="5" rx="2" fill="var(--sb-line-strong)"/>
          <rect x="500" y="91" width="84" height="5" rx="2" fill="var(--sb-line-strong)"/>
          <rect x="500" y="106" width="42" height="12" rx="6" fill="var(--sb-accent)"/>
        </g>
      </svg>`;
    },
    mobile(uid) {
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Mobile app screens">
        <rect x="108" y="10" width="84" height="136" rx="16" class="svc-node"/>
        <rect x="136" y="18" width="28" height="5" rx="2.5" fill="var(--sb-line-strong)"/>
        <rect class="svc-float" x="120" y="34" width="60" height="34" rx="8" fill="var(--sb-accent)" opacity=".18"/>
        <rect x="120" y="76" width="60" height="6" rx="3" fill="var(--sb-line-strong)"/>
        <rect x="120" y="88" width="44" height="6" rx="3" fill="var(--sb-line-strong)"/>
        <rect x="120" y="108" width="60" height="18" rx="9" fill="var(--sb-accent)"/>
        <g class="svc-float" opacity=".9">
          <rect x="28" y="34" width="62" height="96" rx="12" class="svc-node"/>
          <rect x="40" y="50" width="38" height="6" rx="3" fill="var(--sb-accent)" opacity=".7"/>
          <rect x="40" y="64" width="38" height="28" rx="6" fill="var(--sb-card)"/>
        </g>
        <g class="svc-float" style="animation-delay:-1.4s">
          <rect x="210" y="28" width="62" height="96" rx="12" class="svc-node"/>
          <circle cx="241" cy="62" r="14" fill="var(--sb-accent)" opacity=".2"/>
          <rect x="222" y="86" width="38" height="6" rx="3" fill="var(--sb-line-strong)"/>
        </g>
      </svg>`;
    },
    ai(uid) {
      const paths = ['M150,78 L78,42', 'M150,78 L222,42', 'M150,78 L78,118', 'M150,78 L222,118'];
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="AI workflow connecting tools">
        ${paths.map((d, i) => `<path d="${d}" class="svc-flow${i % 2 ? ' svc-dash' : ''}"/>`).join('')}
        ${packets(paths, uid)}
        <circle cx="150" cy="78" r="22" class="svc-node"/>
        <text x="150" y="82" text-anchor="middle" fill="var(--sb-ink)" font-size="11" font-weight="700">AI</text>
        <circle class="svc-pulse" cx="150" cy="78" r="30" fill="none" stroke="var(--sb-accent)" opacity=".35"/>
        <rect x="58" y="28" width="40" height="28" rx="8" class="svc-node"/><rect x="202" y="28" width="40" height="28" rx="8" class="svc-node"/>
        <rect x="58" y="104" width="40" height="28" rx="8" class="svc-node"/><rect x="202" y="104" width="40" height="28" rx="8" class="svc-node"/>
        <text x="78" y="46" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Chat</text>
        <text x="222" y="46" text-anchor="middle" fill="var(--sb-muted)" font-size="8">CRM</text>
        <text x="78" y="122" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Mail</text>
        <text x="222" y="122" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Data</text>
      </svg>`;
    },
    ux() {
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Interface wireframes">
        <rect x="28" y="24" width="150" height="108" rx="10" class="svc-node"/>
        <rect x="42" y="40" width="54" height="8" rx="4" fill="var(--sb-accent)" opacity=".75"/>
        <rect x="42" y="58" width="122" height="6" rx="3" fill="var(--sb-line-strong)"/>
        <rect x="42" y="72" width="98" height="6" rx="3" fill="var(--sb-line-strong)"/>
        <rect x="42" y="92" width="48" height="22" rx="8" fill="var(--sb-accent)"/>
        <g class="svc-float">
          <rect x="168" y="38" width="104" height="86" rx="10" class="svc-node"/>
          <rect x="182" y="54" width="76" height="28" rx="6" fill="var(--sb-card)"/>
          <rect x="182" y="90" width="52" height="6" rx="3" fill="var(--sb-line-strong)"/>
          <rect x="182" y="102" width="36" height="6" rx="3" fill="var(--sb-line-strong)"/>
        </g>
      </svg>`;
    },
    shop(uid) {
      const path = 'M46,108 C90,108 96,58 150,58 C204,58 214,108 254,108';
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Store checkout flow">
        <path d="${path}" class="svc-flow svc-dash"/>
        ${packets([path], uid)}
        <rect x="24" y="86" width="46" height="40" rx="8" class="svc-node"/>
        <path d="M34 104h26l-3 12H37z" fill="none" stroke="var(--sb-accent)" stroke-width="1.6"/>
        <circle cx="40" cy="120" r="2" fill="var(--sb-ink)"/><circle cx="56" cy="120" r="2" fill="var(--sb-ink)"/>
        <rect x="128" y="34" width="46" height="40" rx="8" class="svc-node"/>
        <rect x="138" y="46" width="26" height="6" rx="3" fill="var(--sb-accent)"/>
        <rect x="230" y="86" width="46" height="40" rx="8" class="svc-node"/>
        <path d="M242 108l8 8 16-18" fill="none" stroke="#16a34a" stroke-width="2"/>
        <text x="47" y="80" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Cart</text>
        <text x="151" y="28" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Pay</text>
        <text x="253" y="80" text-anchor="middle" fill="var(--sb-muted)" font-size="8">Done</text>
      </svg>`;
    },
    game() {
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Game scene preview">
        <rect x="36" y="22" width="228" height="112" rx="14" class="svc-node"/>
        <path d="M36 104h228" stroke="var(--sb-line-strong)"/>
        <circle class="svc-float" cx="86" cy="68" r="16" fill="var(--sb-accent)" opacity=".25"/>
        <rect class="svc-bar" x="128" y="58" width="18" height="46" rx="4" fill="var(--sb-accent)" opacity=".7"/>
        <rect class="svc-bar" x="154" y="46" width="18" height="58" rx="4" fill="var(--sb-accent)" opacity=".45" style="animation-delay:.2s"/>
        <rect class="svc-bar" x="180" y="70" width="18" height="34" rx="4" fill="var(--sb-accent)" opacity=".6" style="animation-delay:.4s"/>
        <circle cx="214" cy="52" r="8" fill="#f59e0b"/>
        <rect x="58" y="116" width="42" height="8" rx="4" fill="var(--sb-line-strong)"/>
      </svg>`;
    },
    seo(uid) {
      return `<svg class="svc-diagram svc-chart" viewBox="0 0 640 168" role="img" aria-label="Search growth chart" data-chart="${uid}">
        <defs><linearGradient id="${uid}seo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--sb-accent)" stop-opacity=".22"/><stop offset="1" stop-color="var(--sb-accent)" stop-opacity="0"/></linearGradient></defs>
        <path d="M28 132 C90 124 120 118 160 110 C210 100 240 108 286 86 C330 66 370 74 416 52 C460 32 510 40 612 24 L612 148 L28 148 Z" fill="url(#${uid}seo)"/>
        <path class="svc-line-draw" pathLength="1" d="M28 132 C90 124 120 118 160 110 C210 100 240 108 286 86 C330 66 370 74 416 52 C460 32 510 40 612 24" fill="none" stroke="var(--sb-accent)" stroke-width="2.2"/>
        <line x1="416" x2="416" y1="18" y2="148" stroke="var(--sb-line-strong)" stroke-dasharray="3 4"/>
        <text x="408" y="30" text-anchor="end" fill="var(--sb-faint)" font-size="10" font-family="Inter,sans-serif">FORECAST</text>
        <circle cx="612" cy="24" r="5" fill="var(--sb-raise)" stroke="var(--sb-accent)" stroke-width="2"/>
        <g class="svc-chart-tip" transform="translate(560,48)">
          <rect x="-34" y="-14" width="68" height="18" rx="4" fill="var(--sb-inv)"/>
          <text x="0" y="-1" text-anchor="middle" fill="var(--sb-inv-ink)" font-size="10">+148%</text>
        </g>
      </svg>`;
    },
    market() {
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Marketing funnel">
        <path d="M58 28h184l-28 32H86z" fill="var(--sb-accent)" opacity=".18" stroke="var(--sb-line-strong)"/>
        <path d="M86 68h128l-22 28H108z" fill="var(--sb-accent)" opacity=".28" stroke="var(--sb-line-strong)"/>
        <path d="M108 104h84l-16 24h-52z" fill="var(--sb-accent)" opacity=".55" stroke="var(--sb-line-strong)"/>
        <circle class="svc-pulse" cx="150" cy="44" r="4" fill="var(--sb-accent)"/>
        <text x="150" y="48" text-anchor="middle" fill="var(--sb-ink)" font-size="8">Reach</text>
        <text x="150" y="86" text-anchor="middle" fill="var(--sb-ink)" font-size="8">Engage</text>
        <text x="150" y="120" text-anchor="middle" fill="var(--sb-inv-ink)" font-size="8">Convert</text>
      </svg>`;
    },
    custom(uid) {
      const paths = ['M150,78 H78', 'M150,78 H222', 'M150,78 V36', 'M150,78 V122'];
      return `<svg class="svc-diagram" viewBox="0 0 300 156" role="img" aria-label="Custom software modules">
        ${paths.map((d, i) => `<path d="${d}" class="svc-flow${i % 2 ? ' svc-dash' : ''}"/>`).join('')}
        ${packets(paths, uid)}
        <rect x="122" y="58" width="56" height="40" rx="8" class="svc-node"/>
        <text x="150" y="82" text-anchor="middle" fill="var(--sb-ink)" font-size="10" font-weight="700">CORE</text>
        <rect x="40" y="64" width="38" height="28" rx="7" class="svc-node"/>
        <rect x="222" y="64" width="38" height="28" rx="7" class="svc-node"/>
        <rect x="131" y="14" width="38" height="28" rx="7" class="svc-node"/>
        <rect x="131" y="114" width="38" height="28" rx="7" class="svc-node"/>
      </svg>`;
    }
  };

  const copyFor = (host) => host.id === 'svd'
    ? { tag: 'What We Do', title: ['Nine services,', 'one trusted team'], lead: 'From the first idea to launch and growth, every service has a clear diagram of how the work moves.' }
    : host.id === 'svc'
      ? { tag: 'What We Do', title: ['Services built', 'around your goals'], lead: 'Design, engineering and growth, shown as living systems instead of static icons.' }
      : { tag: 'Our Services', title: ['Everything you need', 'to go digital'], lead: 'Web, apps, AI and growth services, each with a live visual of how the work comes together.' };

  function card(service, uid, detail) {
    const diagram = (diagrams[service.key] || diagrams.web)(uid + service.key);
    const points = detail ? `<ul class="svc-points">${service.points.map((item) => `<li>${item}</li>`).join('')}</ul>` : '';
    const quote = detail ? '<a class="btn pri" href="index.html?page=contact">Get a Quote</a>' : '';
    if (service.wide) {
      return `<article class="svc-frame svc-wide svc-reveal">${brackets()}<div class="svc-card">${diagram}<div class="svc-wide-copy"><div><h3>${service.title}</h3><p>${service.text}</p>${points}${quote}</div><div><h3>Launch-ready delivery</h3><p>Strategy, interface and engineering stay connected so the finished product feels fast, clear and ready to grow.</p></div></div></div></article>`;
    }
    return `<article class="svc-frame${service.span ? ' svc-span' : ''} svc-reveal">${brackets()}<div class="svc-card">${diagram}<div><h3>${service.title}</h3><p>${service.text}</p>${points}${quote}</div></div></article>`;
  }

  function bindCharts(root) {
    root.querySelectorAll('.svc-chart').forEach((svg) => {
      const tip = svg.querySelector('.svc-chart-tip text');
      if (!tip) return;
      svg.addEventListener('pointermove', (event) => {
        const box = svg.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
        tip.textContent = ratio > 0.62 ? 'pred +' + Math.round(90 + ratio * 70) + '%' : 'wk ' + Math.max(1, Math.round(ratio * 8)) + ' +' + Math.round(ratio * 80) + '%';
      });
    });
  }

  hosts.forEach((host, hostIndex) => {
    const detail = host.dataset.detail === 'true';
    const copy = copyFor(host);
    const uid = 'sb' + hostIndex;
    host.innerHTML = `<div class="svc-reveal svc-orbit-head"><span class="svc-orbit-tag">${copy.tag}</span><h2><span>${copy.title[0]}</span><span class="is-muted">${copy.title[1]}</span></h2><p class="svc-orbit-lead">${copy.lead}</p></div><div class="svc-bento">${SERVICES.map((service) => card(service, uid, detail)).join('')}</div>`;
    bindCharts(host);
    if (reduceMotion || !('IntersectionObserver' in window)) host.classList.add('is-in');
    else {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          host.classList.add('is-in');
          io.disconnect();
        }
      }, { threshold: 0.12 });
      io.observe(host);
    }
  });
})();
