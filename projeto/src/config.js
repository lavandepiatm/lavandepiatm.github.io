// Tudo o que muda de uma marca para outra fica aqui: trocar o nome muda o logo, a tampa da caixa e a faixa.
export const MARCA = 'Lavandepia TM';
export const MARCA_NOME = 'Lavandepia TM';

// Contato real (tudo que é "pedir", "agendar" ou "falar" leva ao WhatsApp)
export const WHATSAPP = '5511985988516';
export const WHATSAPP_TXT = '(11) 98598-8516';
export const INSTAGRAM = 'https://www.instagram.com/tamira_rocha/';
export const linkZap = (msg = 'Oi, Tamira! Quero orçamento de lavagem.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// Os cinco destaques do palco. cor: fundo da seção; titulo: o nome gigante, tom sobre tom; tinta: o texto pequeno;
// topo: a linha pequena acima do nome gigante (o preço)
export const SABORES = [
  { id: 'tenis', nome: 'TÊNIS', topo: 'R$ 30', cor: '#1f5fe0', titulo: '#4d82ef', tinta: '#ffffff', arte: '/img/rotulo-tenis.webp',
    desc: 'Todas as cores, todos os modelos. Sola, entressola, cadarço e palmilha: lavagem técnica de ponta a ponta.' },
  { id: 'mochila', nome: 'MOCHILA', topo: 'R$ 40', cor: '#e3262f', titulo: '#f0575e', tinta: '#ffffff', arte: '/img/rotulo-mochila.webp',
    desc: 'Mochila R$ 40 e boné R$ 20. Tira o encardido da alça, do fundo e da aba sem deformar nada.' },
  { id: 'blusa', nome: 'BLUSA', topo: 'R$ 30', cor: '#12a150', titulo: '#3cbf72', tinta: '#ffffff', arte: '/img/rotulo-blusa.webp',
    desc: 'Blusa de frio R$ 30 e camiseta simples R$ 15. Cor preservada e aquele cheirinho de limpo.' },
  { id: 'capacete', nome: 'CAPACETE', topo: 'R$ 45', cor: '#ffc61a', titulo: '#ffdb6b', tinta: '#0b1f3f', arte: '/img/rotulo-capacete.webp',
    desc: 'Capacete R$ 45 e jaqueta de motoboy R$ 55. Higienização por dentro, onde o suor mora.' },
  { id: 'chinelo', nome: 'CHINELO', topo: 'R$ 20', cor: '#0b1f3f', titulo: '#22386a', tinta: '#ffffff', arte: '/img/rotulo-chinelo.webp',
    desc: 'Chinelo de volta à cor de loja, sem a marca do pé. Simples assim, e no capricho.' },
];

// as palavras da faixa que a caixa deixa pela onda (vêm logo atrás dela, repetindo)
export const FRASE_FAIXA = 'SEMPRE LIMPO  •  LIMPEZA TOTAL  •  LIMPO E BRANCO  •  É NÓS NO CAPRICHO';

// A fita (o rótulo que vira a faixa ondulada), em cm. Estas medidas definem a escala da faixa: não mexa sem ler fita.js.
export const EMBALAGEM = {
  rTopo: 4.8,
  rBase: 4.0,
  altura: 9.4,
  saia: 1.0,
  corTampa: '#0b1f3f',
  corFundo: '#f2ead9',
  linhaRotulo: 'lavandepia tm · da quebrada',
  voltaTampa: ['LAVAGEM TÉCNICA', 'NO CAPRICHO'],
};

// A caixa de tênis em 3D, em cm: o corpo (com a arte do serviço em volta) e a tampa com o logo
export const CAIXA = {
  largura: 12,
  profundidade: 7.4,
  altura: 5.2,
  tampa: 1.5, // quanto a tampa desce pelo corpo
  folga: 0.14, // quanto a tampa passa do corpo de cada lado
  corTampa: '#0b1f3f',
  corFundo: '#e9dfca',
};
