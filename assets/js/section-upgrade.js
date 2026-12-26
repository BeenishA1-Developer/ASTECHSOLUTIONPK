/* Professional Why cards. Tech cards keep the original markup and are polished in CSS. */
(() => {
  const whyIcons = [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.8 18c.6-2.4 2.3-3.6 4.2-3.6S12.6 15.6 13.2 18M10.8 18c.6-2.4 2.3-3.6 4.2-3.6s3.6 1.2 4.2 3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h10M5 17h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="18.2" cy="12" r="1.4" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v4M12 16v4M4 12h4M16 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="8" y="8" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  ];
  const whyNotes = ['Goals first', 'One team', 'Clear steps', 'Ready to grow'];

  document.querySelectorAll('.why-card, #why3 .card').forEach((card, index) => {
    card.classList.add('why-card');
    const icon = card.querySelector('.ic');
    const title = card.querySelector('h3');
    if (!icon || !title) return;
    card.classList.add('why-pro');
    icon.innerHTML = whyIcons[index % whyIcons.length];
    if (!card.querySelector('.why-pro-top')) {
      const top = document.createElement('div');
      top.className = 'why-pro-top';
      icon.replaceWith(top);
      top.append(icon);
      top.insertAdjacentHTML('beforeend', `<span class="why-pro-num">0${(index % 4) + 1}</span>`);
    }
    if (!card.querySelector('.why-pro-foot')) {
      card.insertAdjacentHTML('beforeend', `<span class="why-pro-foot">${whyNotes[index % whyNotes.length]}</span>`);
    }
  });
})();
