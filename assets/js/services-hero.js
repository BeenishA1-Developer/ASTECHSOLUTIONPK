/* Services hero: four service photos, auto-advancing one by one. */
(() => {
  const root = document.getElementById('servicesHeroSlider');
  if (!root) return;

  const slides = [...root.querySelectorAll('.services-hero-slide')];
  const dots = [...root.querySelectorAll('.services-hero-dots button')];
  const prev = document.getElementById('servicesHeroPrev');
  const next = document.getElementById('servicesHeroNext');
  const progress = document.getElementById('servicesHeroProgress');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = 3800;
  let index = 0;
  let timer = 0;
  let started = 0;
  let raf = 0;
  let paused = false;

  const setProgress = (value) => {
    if (progress) progress.style.width = `${Math.max(0, Math.min(100, value))}%`;
  };
  const stopProgress = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const tick = (now) => {
    if (paused || reduceMotion) {
      raf = 0;
      return;
    }
    setProgress(((now - started) / delay) * 100);
    if (now - started < delay) raf = requestAnimationFrame(tick);
  };
  const startProgress = () => {
    stopProgress();
    started = performance.now();
    setProgress(0);
    if (!reduceMotion) raf = requestAnimationFrame(tick);
  };

  const go = (nextIndex) => {
    const target = (nextIndex + slides.length) % slides.length;
    if (target === index) return;
    slides[index].classList.remove('is-active');
    slides[index].classList.add('is-leaving');
    const leaving = slides[index];
    setTimeout(() => leaving.classList.remove('is-leaving'), 800);
    index = target;
    slides[index].classList.add('is-active');
    dots.forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle('is-active', on);
      dot.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    startProgress();
  };

  const play = () => {
    clearTimeout(timer);
    if (reduceMotion || paused || document.hidden) return;
    timer = setTimeout(() => {
      go(index + 1);
      play();
    }, delay);
    startProgress();
  };
  const pause = () => {
    paused = true;
    clearTimeout(timer);
    stopProgress();
  };
  const resume = () => {
    paused = false;
    play();
  };
  const move = (dir) => {
    go(index + dir);
    resume();
  };

  prev?.addEventListener('click', (event) => {
    event.preventDefault();
    move(-1);
  });
  next?.addEventListener('click', (event) => {
    event.preventDefault();
    move(1);
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      go(+dot.dataset.slide);
      resume();
    });
  });

  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', resume);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else resume();
  });
  addEventListener('pageshow', resume);
  addEventListener('focus', resume);

  play();
})();
