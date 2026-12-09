// Antes e depois: o botão troca a foto (com um esmaecer). Quando o cartão chega na tela, ele mostra o depois sozinho
// uma vez (por marco, com tempo fixo), para quem só rola a página também ver o resultado.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function galeria({ el, reduzido }) {
  el.querySelectorAll('[data-ad]').forEach((card) => {
    const botoes = [...card.querySelectorAll('.ad__btn')];
    const mostra = (lado) => {
      card.classList.toggle('is-depois', lado === 'depois');
      botoes.forEach((b) => { const sim = b.dataset.lado === lado; b.classList.toggle('is-ativo', sim); b.setAttribute('aria-pressed', String(sim)); });
    };
    let mexeu = false;
    botoes.forEach((b) => b.addEventListener('click', () => { mexeu = true; mostra(b.dataset.lado); }));
    if (reduzido) return;
    ScrollTrigger.create({
      trigger: card, start: 'top 60%', once: true,
      onEnter: () => setTimeout(() => { if (!mexeu) mostra('depois'); }, 900),
    });
  });
}
