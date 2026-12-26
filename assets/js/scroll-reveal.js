/* Modern scroll reveals for every page. Headings rise, cards ease in from the sides. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('scroll-ready');

  const skipRoot = '.hero, .about-hero, header, #intro, .svc-orbit, .ind-board, .process-flow, .home-hero, .mq';
  let observer = null;

  const visibleView = () => document.querySelector('.view.on');

  const mark = (el, variant, delay) => {
    if (!el || el.classList.contains('sr-item') || el.closest(skipRoot) || el.hidden) return;
    el.classList.add('sr-item', variant);
    el.style.setProperty('--sr-delay', `${delay}ms`);
  };

  const side = (index) => (index % 3 === 0 ? 'sr-left' : index % 3 === 1 ? 'sr-up' : 'sr-right');

  const collect = (view) => {
    const items = [];
    const add = (el, variant, delay) => {
      mark(el, variant, delay);
      if (el?.classList.contains('sr-item')) items.push(el);
    };

    view.querySelectorAll('section:not(.hero):not(.about-hero) .sh').forEach((heading) => {
      add(heading, 'sr-up', 0);
    });

    view.querySelectorAll('section:not(.hero):not(.about-hero) .grid, section:not(.hero) .tl, section:not(.hero) .chips, section:not(.hero) .strip').forEach((group) => {
      [...group.children].forEach((child, index) => {
        add(child, side(index), Math.min(index, 6) * 70);
      });
    });

    view.querySelectorAll('section:not(.hero):not(.about-hero) .rs, section:not(.hero) .car, section:not(.hero) .rctl, section:not(.hero) .avs, section:not(.hero) .stage, section:not(.hero) .lyw, section:not(.hero) #trend, section:not(.hero) .hint').forEach((block, index) => {
      add(block, index % 2 ? 'sr-right' : 'sr-up', 50);
    });

    view.querySelectorAll('section:not(.hero):not(.about-hero) .rv').forEach((block) => {
      if (block.matches('.grid, .tl, .chips, .strip, .car, .rs')) return;
      if (block.querySelector(':scope > .card, :scope .contact-method')) {
        [...block.children].forEach((child, index) => add(child, side(index), Math.min(index, 5) * 60));
        return;
      }
      add(block, block.matches('.msg, .contact-info, .contact-form') ? 'sr-left' : 'sr-up', 40);
    });

    view.querySelectorAll('section:not(.hero):not(.about-hero) .card').forEach((card, index) => {
      if (card.closest('.grid, .rs, .car, .svc-orbit, .ind-board, .process-flow, .contact-info')) return;
      add(card, index % 2 ? 'sr-right' : 'sr-left', 40);
    });

    view.querySelectorAll('section.cta .wrap > *, .newsletter-signup-section > *').forEach((block, index) => {
      add(block, index % 2 ? 'sr-right' : 'sr-up', Math.min(index, 4) * 60);
    });

    document.querySelectorAll('#ft .fg > *, #ft .footer-newsletter-request, #ft .fbar').forEach((block, index) => {
      add(block, side(index), Math.min(index, 4) * 50);
    });

    return [...new Set(items.filter((el) => el.classList.contains('sr-item')))];
  };

  const revealVisible = (view) => {
    const nodes = [
      ...(view ? view.querySelectorAll('.sr-item:not(.is-in)') : []),
      ...document.querySelectorAll('#ft .sr-item:not(.is-in)')
    ];
    nodes.forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.top < innerHeight * 0.94 && box.bottom > 0) el.classList.add('is-in');
    });
  };

  const start = () => {
    const view = visibleView();
    if (!view) return;
    observer?.disconnect();
    const items = collect(view);
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    items.forEach((el) => observer.observe(el));
    revealVisible(view);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      revealVisible(visibleView());
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  const refreshSoon = () => {
    requestAnimationFrame(() => requestAnimationFrame(start));
  };

  try {
    start();
  } catch (error) {
    document.documentElement.classList.remove('scroll-ready');
    throw error;
  }

  addEventListener('hashchange', refreshSoon);
  addEventListener('popstate', refreshSoon);
  document.addEventListener('click', (event) => {
    if (event.target.closest('a[href*="page="], a[data-v]')) refreshSoon();
  });

  const list = document.querySelector('#list');
  if (list) {
    new MutationObserver(() => {
      if (!document.querySelector('#v-blog.on')) return;
      [...list.children].forEach((card, index) => {
        mark(card, index % 2 ? 'sr-right' : 'sr-left', Math.min(index, 6) * 60);
        if (card.classList.contains('sr-item') && !card.classList.contains('is-in')) observer?.observe(card);
      });
      revealVisible(document.querySelector('#v-blog'));
    }).observe(list, { childList: true });
  }
})();
