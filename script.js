document.documentElement.classList.add('js');

// Filtro de projetos
const botoes = document.querySelectorAll('.filtro');
const cards = document.querySelectorAll('.grade .card');
botoes.forEach((b) => b.addEventListener('click', () => {
  botoes.forEach((x) => { x.classList.toggle('ativo', x === b); x.setAttribute('aria-pressed', x === b); });
  const f = b.dataset.filtro;
  cards.forEach((c) => { c.hidden = f !== 'todos' && !c.dataset.cat.split(' ').includes(f); });
}));

// Luz que segue o mouse nos cards
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Fundo: rede de pontos que reage ao mouse
(() => {
  const canvas = document.getElementById('rede');
  const ctx = canvas.getContext('2d');
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = { x: -9999, y: -9999 };
  let pontos = [];
  let w = 0;
  let h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function montar() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const qtd = Math.round(Math.min(90, (w * h) / 16000));
    pontos = Array.from({ length: qtd }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }

  function desenhar() {
    ctx.clearRect(0, 0, w, h);
    const dist = 130;
    for (const p of pontos) {
      if (!calmo) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
    }
    for (let i = 0; i < pontos.length; i++) {
      const a = pontos[i];
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      const perto = dm < 180 ? 1 - dm / 180 : 0;
      for (let j = i + 1; j < pontos.length; j++) {
        const b = pontos[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < dist) {
          const alfa = (1 - d / dist) * (0.10 + perto * 0.45);
          ctx.strokeStyle = perto > 0 ? `rgba(244,194,84,${alfa})` : `rgba(255,255,255,${alfa})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = perto > 0 ? `rgba(244,194,84,${0.35 + perto * 0.6})` : 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.3 + perto * 1.5, 0, Math.PI * 2); ctx.fill();
    }
    if (!calmo) requestAnimationFrame(desenhar);
  }

  window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; if (calmo) desenhar(); });
  window.addEventListener('resize', () => { montar(); if (calmo) desenhar(); });
  montar();
  desenhar();
})();

// Topo: pílula ao rolar, some descendo, volta subindo, marca a seção na tela
(() => {
  const topo = document.getElementById('topo');
  const nav = topo.querySelector('.topo-nav');
  const pilula = nav.querySelector('.topo-pilula');
  const links = [...nav.querySelectorAll('a[data-secao]')];
  let ultimo = window.scrollY;

  function rolagem() {
    const y = window.scrollY;
    topo.classList.toggle('rolou', y > 24);
    if (Math.abs(y - ultimo) > 6) {
      topo.classList.toggle('escondido', y > ultimo && y > 480);
      ultimo = y;
    }
    if (y < 300) marcar(null);
  }

  function marcar(id) {
    const atual = links.find((a) => a.dataset.secao === id);
    links.forEach((a) => (a === atual ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (!atual) { pilula.style.opacity = '0'; return; }
    pilula.style.width = `${atual.offsetWidth}px`;
    pilula.style.transform = `translateX(${atual.offsetLeft}px)`;
    pilula.style.opacity = '1';
  }

  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) marcar(e.target.id);
  }, { rootMargin: '-35% 0px -60% 0px' });
  links.forEach((a) => { const s = document.getElementById(a.dataset.secao); if (s) obs.observe(s); });

  window.addEventListener('scroll', rolagem, { passive: true });
  // troca de idioma muda a largura dos itens: reposiciona a pílula
  window.addEventListener('idioma', () => { const a = links.find((l) => l.hasAttribute('aria-current')); if (a) marcar(a.dataset.secao); });
  rolagem();
})();

// Trajetória: linha que cresce com a rolagem e itens que sobem ao entrar na tela (como no site do Astreos)
(() => {
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const itens = document.querySelectorAll('.sobe');
  if (calmo || !('IntersectionObserver' in window)) {
    itens.forEach((el) => el.classList.add('visivel'));
  } else {
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    itens.forEach((el) => obs.observe(el));
  }

  const linha = document.getElementById('linha-tempo');
  const prog = linha && linha.querySelector('.lt-progresso');
  if (!prog) return;
  function atualizar() {
    // 0% quando o topo da lista chega ao meio da tela; 100% quando o fim dela chega lá.
    const r = linha.getBoundingClientRect();
    const meio = window.innerHeight / 2;
    const v = calmo ? 1 : Math.min(1, Math.max(0, (meio - r.top) / r.height));
    prog.style.height = `calc(${(v * 100).toFixed(2)}% - ${(v * 16).toFixed(2)}px)`;
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();
