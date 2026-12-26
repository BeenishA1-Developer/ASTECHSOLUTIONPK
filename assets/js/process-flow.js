/* Animated process journey for Home and About. */
(() => {
  const mounts = [
    { host: document.querySelector('#proc2'), section: document.querySelector('#home-process') },
    { host: document.querySelector('#proc'), section: document.querySelector('#about-process') },
    { host: document.querySelector('#proc3'), section: document.querySelector('#services-process') }
  ].filter(item => item.host && item.section);
  if (!mounts.length) return;

  const steps = [
    { t: 'Discover', d: 'Understand goals', x: 'We learn your audience, offer, and the result the product needs to create.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15.6 15.6 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' },
    { t: 'Plan', d: 'Scope and roadmap', x: 'We turn the idea into a clear scope, timeline, and delivery path.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6.5h14M5 12h10M5 17.5h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="18.2" cy="12" r="1.5" fill="currentColor"/></svg>' },
    { t: 'Design', d: 'UI and experience', x: 'We shape screens, flows, and a visual system that feels clear on every device.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 9h16M8 13h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' },
    { t: 'Develop', d: 'Engineer solid code', x: 'We build the product with clean structure, performance, and room to grow.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.2 8.2-3.6 3.8 3.6 3.8M15.8 8.2l3.6 3.8-3.6 3.8M13.2 6.4 10.8 17.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { t: 'Test', d: 'Quality and performance', x: 'We check flows, devices, and speed so launch day feels calm.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.2 17 19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { t: 'Launch & Support', d: 'Go live, stay close', x: 'We launch with care and stay available as the product starts working for you.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V7M7.5 11.5 12 7l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 19h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' }
  ];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  mounts.forEach(({ host, section }, mountIndex) => {
    let index = 0;
    let timer = 0;
    host.innerHTML = `
      <div class="process-flow">
        <div class="process-track" aria-hidden="true"><i class="process-bar"></i></div>
        <div class="process-steps" role="tablist" aria-label="Project process">
          ${steps.map((step, i) => `<button class="process-step${i === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 0}" style="--i:${i}" data-step="${i}">
            <span class="process-node">${step.icon}<b>0${i + 1}</b></span>
            <span><h3>${step.t}</h3><p>${step.d}</p></span>
          </button>`).join('')}
        </div>
        <div class="process-detail">
          <div class="process-detail-icon">${steps[0].icon}</div>
          <div>
            <small>Step 01 of 06</small>
            <h3>${steps[0].t}</h3>
            <p>${steps[0].x}</p>
          </div>
          <div class="process-detail-nav">
            <button type="button" class="process-prev" aria-label="Previous step"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
            <button type="button" class="process-next" aria-label="Next step"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          </div>
        </div>
      </div>`;

    const buttons = [...host.querySelectorAll('.process-step')];
    const detail = host.querySelector('.process-detail');
    const bar = host.querySelector('.process-bar');
    const setStep = (next) => {
      index = (next + steps.length) % steps.length;
      const step = steps[index];
      buttons.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === index);
        btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      detail.querySelector('.process-detail-icon').innerHTML = step.icon;
      detail.querySelector('small').textContent = `Step 0${index + 1} of 06`;
      detail.querySelector('h3').textContent = step.t;
      detail.querySelector('p').textContent = step.x;
      if (bar) bar.style.width = `${((index + 1) / steps.length) * 100}%`;
    };
    const play = () => {
      clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(() => setStep(index + 1), 3200 + mountIndex * 200);
    };

    buttons.forEach(btn => btn.addEventListener('click', () => { setStep(+btn.dataset.step); play(); }));
    host.querySelector('.process-prev').addEventListener('click', () => { setStep(index - 1); play(); });
    host.querySelector('.process-next').addEventListener('click', () => { setStep(index + 1); play(); });
    host.addEventListener('pointerenter', () => clearInterval(timer));
    host.addEventListener('pointerleave', play);

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      section.classList.add('is-in');
      setStep(0);
      play();
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(section);
  });
})();
