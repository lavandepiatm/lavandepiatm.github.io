// Mochila em 3D, feita em código (cm): toma o lugar da caixa no serviço da mochila. É montada "deitada de costas"
// (a frente virada para +y, o alto para −z), na mesma posição em que a caixa mostra a tampa: no palco dos serviços,
// visto de cima, ela fica de frente para quem olha e gira como a caixa.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const tecido = (cor, extra = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.86, metalness: 0, sheen: 0.35, sheenRoughness: 0.9, sheenColor: cor, ...extra });

function etiqueta(nome) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(0, 0, 512, 192, 36);
  ctx.fill();
  ctx.fillStyle = '#0b1f3f';
  ctx.font = '800 80px "Bricolage Grotesque Variable"';
  ctx.letterSpacing = '10px';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(nome.toUpperCase(), 262, 100, 460);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function criaMochila({ nome = 'tamira', corpo: corCorpo = '#1f5fe0', detalhe = '#0b1f3f' } = {}) {
  const empe = new THREE.Group(); // montada em pé (alto +y, frente +z) e depois deitada de costas
  const L = 9, A = 11.5, P = 4.2;

  const corpo = new THREE.Mesh(new RoundedBoxGeometry(L, A, P, 6, 1.25), tecido(corCorpo));
  empe.add(corpo);

  // o bolso da frente, com o zíper em cima
  const bolso = new THREE.Mesh(new RoundedBoxGeometry(L * 0.74, A * 0.4, 1.4, 5, 0.6), tecido(detalhe));
  bolso.position.set(0, -A * 0.22, P / 2 + 0.25);
  empe.add(bolso);
  const ziper = new THREE.Mesh(new THREE.BoxGeometry(L * 0.62, 0.12, 0.08), new THREE.MeshStandardMaterial({ color: '#c9d4e3', metalness: 0.6, roughness: 0.35 }));
  ziper.position.set(0, -A * 0.22 + A * 0.13, P / 2 + 0.98);
  empe.add(ziper);
  // o zíper grande, em arco no alto do corpo
  const arco = new THREE.Mesh(new THREE.TorusGeometry(L * 0.36, 0.07, 8, 48, Math.PI), ziper.material);
  arco.position.set(0, A * 0.14, P / 2 + 0.02);
  empe.add(arco);
  const puxador = new THREE.Mesh(new RoundedBoxGeometry(0.35, 1.1, 0.18, 2, 0.08), ziper.material);
  puxador.position.set(L * 0.36, A * 0.1, P / 2 + 0.12);
  empe.add(puxador);

  // a etiqueta da marca no bolso
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.28), new THREE.MeshStandardMaterial({ map: etiqueta(nome), roughness: 0.6 }));
  tag.position.set(0, -A * 0.24, P / 2 + 0.96);
  empe.add(tag);

  // a alça de mão no alto
  const alca = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.36, 12, 40, Math.PI), tecido(detalhe));
  alca.position.set(0, A / 2 - 0.35, 0.6);
  empe.add(alca);

  // os bolsos laterais (dão a silhueta de mochila de frente)
  for (const x of [-1, 1]) {
    const lateral = new THREE.Mesh(new RoundedBoxGeometry(1.1, A * 0.36, P * 0.72, 4, 0.45), tecido(detalhe));
    lateral.position.set(x * (L / 2 + 0.25), -A * 0.2, 0);
    empe.add(lateral);
  }

  // as alças das costas (aparecem pelos lados quando ela gira)
  for (const x of [-L * 0.27, L * 0.27]) {
    const alcaCostas = new THREE.Mesh(new RoundedBoxGeometry(1.4, A * 0.66, 0.5, 3, 0.22), tecido(detalhe));
    alcaCostas.position.set(x, A * 0.08, -P / 2 - 0.2);
    empe.add(alcaCostas);
  }

  const mochila = new THREE.Group();
  empe.rotation.x = -Math.PI / 2; // deitada de costas: a frente para +y, o alto para −z
  mochila.add(empe);
  mochila.position.y = 0.4;
  return mochila;
}
