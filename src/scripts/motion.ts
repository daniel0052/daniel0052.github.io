const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// US-02.AC-2: revela seções e itens ao entrar na tela.
const targets = document.querySelectorAll<HTMLElement>('.reveal, .stagger');
if (!('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

// Brilho de fundo que segue o ponteiro (CSSOM é permitido pela CSP).
if (!reduced && matchMedia('(pointer: fine)').matches) {
  const root = document.documentElement;
  let frame = 0;
  window.addEventListener('pointermove', (ev) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      root.style.setProperty('--mx', `${ev.clientX}px`);
      root.style.setProperty('--my', `${ev.clientY}px`);
    });
  }, { passive: true });
}

// Inclinação 3D leve nos cards de projeto.
if (!reduced && matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}
