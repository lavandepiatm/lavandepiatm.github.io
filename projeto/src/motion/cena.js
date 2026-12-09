// A cena da Tamira no card "Bora agendar?": pisca de vez em quando (num ritmo que não se repete igual), anda um
// pouco com a rolagem e, no mouse, inclina de leve na direção do cursor. Com movimento reduzido, fica parada.
import { gsap } from 'gsap';

export function cena({ el, reduzido }) {
  if (!el || reduzido) return;
  const quadro = el.querySelector('.cena__quadro');
  let visivel = false, timer = 0;

  // piscar: um, às vezes dois seguidos, a cada 2,5 a 5,5 s, só com o card na tela
  const pisca = () => {
    el.classList.remove('is-piscando');
    void el.offsetWidth; // reinicia a animação
    el.classList.add('is-piscando');
  };
  const agenda = () => {
    clearTimeout(timer);
    if (!visivel) return;
    timer = setTimeout(() => {
      pisca();
      if (Math.random() < 0.25) setTimeout(pisca, 260);
      agenda();
    }, 2500 + Math.random() * 3000);
  };
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; agenda(); }).observe(el);

  // rolagem: a ilustração sobe um pouco mais devagar que o card (imagem segue a rolagem)
  gsap.fromTo(quadro, { yPercent: -3, scale: 1.08 }, {
    yPercent: 3, scale: 1.08, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // mouse: inclina na direção do cursor (só com cursor de verdade)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    gsap.set(el, { transformPerspective: 900 });
    const vai = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const vem = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      if (document.documentElement.classList.contains('is-scrolling')) return;
      const r = el.getBoundingClientRect();
      vai(((e.clientX - r.left) / r.width - 0.5) * 7);
      vem(-((e.clientY - r.top) / r.height - 0.5) * 7);
    });
    el.addEventListener('pointerleave', () => { vai(0); vem(0); });
    el.addEventListener('pointerenter', pisca);
  }
}
