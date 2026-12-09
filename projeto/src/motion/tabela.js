// Como funciona + tabela de preços: o título monta letra a letra e os passos, o recibo e os pilares entram por marco
// (tempo fixo, uma vez), quando chegam na tela.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { quebraLetras, animaLetras } from './letras.js';

export function tabela({ el, reduzido }) {
  if (reduzido) return;
  const letras = [...el.querySelectorAll('.tabela__titulo .l')].flatMap((l) => quebraLetras(l));
  const passos = el.querySelectorAll('.passo');
  const recibo = el.querySelector('.recibo');
  const pilares = el.querySelectorAll('.pilares li');
  gsap.set(letras, { opacity: 0 });
  gsap.set([...passos, recibo, ...pilares], { opacity: 0, y: 40 });
  ScrollTrigger.create({
    trigger: el, start: 'top 70%', once: true,
    onEnter: () => {
      animaLetras(gsap.utils.shuffle([...letras]), {
        de: () => ({ y: 60, r: gsap.utils.random(-16, 16), s: 0.7, a: 0 }),
        duracao: 0.55, atraso: (k) => k * 0.04, ease: 'back.out(2.2)',
      }).catch(() => {});
      gsap.to(passos, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.2, ease: 'back.out(1.6)', clearProps: 'transform' });
      gsap.to(recibo, { opacity: 1, y: 0, duration: 0.7, delay: 0.35, ease: 'back.out(1.4)', clearProps: 'transform' });
    },
  });
  ScrollTrigger.create({
    trigger: el.querySelector('.pilares'), start: 'top 90%', once: true,
    onEnter: () => gsap.to(pilares, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'back.out(1.8)', clearProps: 'transform' }),
  });
}
