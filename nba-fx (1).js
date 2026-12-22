// NBA-HUB animation add-on. Layers on top of the existing page.
(() => {
  const css = `
    html { scroll-behavior: smooth; }
    #fx-bar { position: fixed; top: 0; left: 0; height: 3px; width: 100%; z-index: 9999;
      background: linear-gradient(90deg, #0a66ff, #00c2d7); transform-origin: left;
      transform: scaleX(0); pointer-events: none; }
    .fx-hero { position: relative; isolation: isolate; overflow: hidden; }
    .fx-hero > canvas.fx-net { position: absolute; inset: 0; width: 100%; height: 100%;
      z-index: -1; pointer-events: none; }
    h1 { letter-spacing: -0.02em; }
    button, a[href^="#"] { transition: transform .2s, box-shadow .2s; }
    button:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(10,102,255,.25); }
    :focus-visible { outline: 3px solid #0a66ff; outline-offset: 2px; }
  `;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const bar = Object.assign(document.createElement('div'), { id: 'fx-bar' });
  document.body.appendChild(bar);
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, { passive: true });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rise = (el, delay = 0) => el.animate(
    [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }],
    { duration: 700, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });

  // Section headings and their content rise in once, on first view
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    rise(e.target);
    seen.unobserve(e.target);
  }), { threshold: 0.2 });
  document.querySelectorAll('h2, h3').forEach(h => seen.observe(h.parentElement));

  const h1 = document.querySelector('h1');
  if (!h1) return;
  rise(h1);

  // Moving "connected network" behind the hero
  const hero = h1.closest('section, header') || h1.parentElement;
  hero.classList.add('fx-hero');
  const canvas = Object.assign(document.createElement('canvas'), { className: 'fx-net' });
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w, h, dots;

  const resize = () => {
    w = canvas.width = hero.offsetWidth;
    h = canvas.height = hero.offsetHeight;
    dots = Array.from({ length: Math.min(70, Math.floor(w / 18)) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      dx: (Math.random() - .5) * .5, dy: (Math.random() - .5) * .5
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((a, i) => {
      a.x += a.dx; a.y += a.dy;
      if (a.x < 0 || a.x > w) a.dx *= -1;
      if (a.y < 0 || a.y > h) a.dy *= -1;
      ctx.fillStyle = 'rgba(10,102,255,.6)';
      ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 130) continue;
        ctx.strokeStyle = `rgba(0,140,230,${(1 - d / 130) * .3})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    });
    requestAnimationFrame(draw);
  };

  addEventListener('resize', resize);
  resize();
  draw();
})();
