// As peças em 3D de cada serviço, feitas em código (cm), no lugar da caixa: blusa, capacete e chinelo (a mochila mora
// em mochila.js). Todas na mesma posição da caixa: a frente virada para +y (para quem olha, no palco visto de cima)
// e o alto para −z. As peças que ficam deitadas (blusa, chinelo) são desenhadas no plano e depois deitadas.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { criaMochila } from './mochila.js';

const AZUL = '#1f5fe0', MARINHO = '#0b1f3f', BRANCO = '#f4f6f9';

function rotuloTexto(linhas, { cor = MARINHO, fundo = null, w = 512, h = 256 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (fundo) { ctx.fillStyle = fundo; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 28); ctx.fill(); }
  ctx.fillStyle = cor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  linhas.forEach(([t, px, y, esp]) => {
    ctx.font = `800 ${px}px "Bricolage Grotesque Variable"`;
    ctx.letterSpacing = `${esp}px`;
    ctx.fillText(t, w / 2 + esp / 2, y, w * 0.92);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// o nome em duas linhas: "LAVANDEPIA" pequeno em cima e "TM" grande (ou o nome inteiro, se for curto)
function marcaLinhas(nome) {
  const p = nome.toUpperCase().split(' ');
  if (p.length > 1) return [[p.slice(0, -1).join(' '), 50, 58, 12], [p.at(-1), 150, 160, 10]];
  return [[p[0], 104, 112, 14], ['LAVAGEM TÉCNICA', 30, 196, 8]];
}

// uma forma desenhada no plano (x para o lado, y para o alto), extrudada para +z e deitada: a face de cima vira +y
function deita(grupo) {
  const g = new THREE.Group();
  grupo.rotation.x = -Math.PI / 2;
  g.add(grupo);
  return g;
}

/** camiseta dobrada aberta, deitada, com a estampa da marca no peito */
export function criaBlusa({ nome = 'tamira' } = {}) {
  const s = new THREE.Shape();
  // meia camiseta (lado direito), espelhada depois: gola, ombro, manga, cava, barra
  const meia = [[0, 5.6], [1.6, 5.7], [2.4, 6.1], [5.2, 5.1], [7.4, 2.4], [5.6, 1.1], [4.6, 2.2], [4.5, -6.2], [0, -6.3]];
  s.moveTo(0, 4.3);
  s.quadraticCurveTo(1.3, 4.4, 1.9, 5.9); // a gola
  [[2.4, 6.1], [5.2, 5.1], [7.4, 2.4], [5.6, 1.1], [4.6, 2.2], [4.5, -6.0]].forEach(([x, y]) => s.lineTo(x, y));
  s.quadraticCurveTo(4.5, -6.4, 4.1, -6.4);
  s.lineTo(-4.1, -6.4);
  s.quadraticCurveTo(-4.5, -6.4, -4.5, -6.0);
  [[-4.6, 2.2], [-5.6, 1.1], [-7.4, 2.4], [-5.2, 5.1], [-2.4, 6.1], [-1.9, 5.9]].forEach(([x, y]) => s.lineTo(x, y));
  s.quadraticCurveTo(-1.3, 4.4, 0, 4.3);
  void meia;
  const tecido = new THREE.MeshPhysicalMaterial({ color: BRANCO, roughness: 0.9, sheen: 0.5, sheenRoughness: 0.9, sheenColor: '#ffffff' });
  const corpo = new THREE.Mesh(
    new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.35, bevelSegments: 4, curveSegments: 24 }),
    tecido,
  );
  const plano = new THREE.Group();
  plano.add(corpo);
  // a ribana da gola
  const gola = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.22, 10, 40, Math.PI), new THREE.MeshPhysicalMaterial({ color: AZUL, roughness: 0.85 }));
  gola.rotation.z = Math.PI;
  gola.scale.y = 0.85;
  gola.position.set(0, 5.75, 0.9);
  plano.add(gola);
  // as barras das mangas
  for (const k of [-1, 1]) {
    const barra = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.45, 0.3, 2, 0.12), gola.material);
    barra.position.set(k * 6.5, 1.75, 0.92);
    barra.rotation.z = k * 0.62;
    plano.add(barra);
  }
  // a estampa no peito
  const estampa = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 3),
    new THREE.MeshStandardMaterial({ map: rotuloTexto(marcaLinhas(nome), { cor: MARINHO }), transparent: true, roughness: 0.8 }),
  );
  estampa.position.set(0, 1.2, 0.86);
  plano.add(estampa);
  plano.position.z = -0.4;
  return deita(plano);
}

/** capacete de moto: casco branco com a faixa azul, viseira escura e queixeira */
export function criaCapacete({ nome = 'tamira' } = {}) {
  const r = 5.2;
  const emPe = new THREE.Group();
  const casco = new THREE.Mesh(
    new THREE.SphereGeometry(r, 64, 40, 0, Math.PI * 2, 0, Math.PI * 0.72),
    new THREE.MeshPhysicalMaterial({ color: BRANCO, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }),
  );
  casco.scale.set(1, 1.02, 1.12);
  emPe.add(casco);
  // a viseira, na frente (+z)
  const viseira = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.015, 48, 24, Math.PI / 2 - 0.95, 1.9, Math.PI * 0.36, Math.PI * 0.19),
    new THREE.MeshPhysicalMaterial({ color: '#132033', roughness: 0.06, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.02 }),
  );
  viseira.scale.copy(casco.scale);
  emPe.add(viseira);
  // a faixa azul de frente para trás, por cima
  const faixa = new THREE.Mesh(new THREE.TorusGeometry(r * 1.0, 0.22, 10, 64, Math.PI), new THREE.MeshPhysicalMaterial({ color: AZUL, roughness: 0.3, clearcoat: 1 }));
  faixa.rotation.y = Math.PI / 2;
  faixa.scale.set(1.12, 1.02, 1.6);
  void faixa; // a faixa por cima ficou parecendo alça: o azul vai na queixeira
  // a queixeira, embaixo da viseira
  const queixo = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.01, 48, 16, Math.PI / 2 - 0.9, 1.8, Math.PI * 0.6, Math.PI * 0.16),
    new THREE.MeshPhysicalMaterial({ color: AZUL, roughness: 0.3, clearcoat: 1, side: THREE.DoubleSide }),
  );
  queixo.scale.copy(casco.scale);
  emPe.add(queixo);
  // a borda de baixo, acolchoada
  const borda = new THREE.Mesh(new THREE.TorusGeometry(r * Math.sin(Math.PI * 0.72) * 1.0, 0.3, 10, 64), new THREE.MeshPhysicalMaterial({ color: '#1b2433', roughness: 0.8 }));
  borda.rotation.x = Math.PI / 2;
  borda.position.y = r * Math.cos(Math.PI * 0.72) * 1.02;
  borda.scale.set(1, 1.12, 1);
  emPe.add(borda);
  // o nome na lateral
  for (const k of [-1, 1]) {
    const lado = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 1.6),
      new THREE.MeshStandardMaterial({ map: rotuloTexto(marcaLinhas(nome), { cor: MARINHO }), transparent: true, roughness: 0.3 }),
    );
    lado.position.set(k * r * 1.02, 0.4, -0.4);
    lado.rotation.y = k * Math.PI / 2;
    emPe.add(lado);
  }
  emPe.rotation.x = -Math.PI / 2;
  const g = new THREE.Group();
  g.add(emPe);
  g.position.y = 0.6;
  return g;
}

function solado() {
  // a sola de um chinelo (pé direito), em cm: dedos largos, meio estreito, calcanhar redondo
  const s = new THREE.Shape();
  s.moveTo(0, 5.6);
  s.bezierCurveTo(1.9, 5.6, 2.4, 3.8, 2.3, 2.2);
  s.bezierCurveTo(2.2, 0.6, 1.5, -0.6, 1.6, -2.4);
  s.bezierCurveTo(1.7, -4.4, 1.2, -5.6, 0, -5.6);
  s.bezierCurveTo(-1.3, -5.6, -1.8, -4.4, -1.7, -2.4);
  s.bezierCurveTo(-1.6, -0.8, -2.2, 0.6, -2.2, 2.2);
  s.bezierCurveTo(-2.2, 4.0, -1.6, 5.6, 0, 5.6);
  return s;
}

/** par de chinelos deitados, com a sola em duas cores e as tiras */
export function criaChinelo() {
  const geo = new THREE.ExtrudeGeometry(solado(), { depth: 0.7, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.2, bevelSegments: 3, curveSegments: 32 });
  const topo = new THREE.MeshPhysicalMaterial({ color: BRANCO, roughness: 0.7 });
  const lado = new THREE.MeshPhysicalMaterial({ color: AZUL, roughness: 0.55 });
  const tira = new THREE.MeshPhysicalMaterial({ color: MARINHO, roughness: 0.45, clearcoat: 0.5 });
  const plano = new THREE.Group();
  for (const k of [-1, 1]) {
    const pe = new THREE.Group();
    pe.add(new THREE.Mesh(geo, [topo, lado]));
    // as tiras: do pino entre os dedos até os dois lados do meio da sola, arqueando para cima
    for (const lx of [-1, 1]) {
      const curva = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 3.6, 0.95), new THREE.Vector3(lx * 0.9, 2.4, 2.1),
        new THREE.Vector3(lx * 1.7, 0.9, 1.6), new THREE.Vector3(lx * 2.0, 0.2, 0.95),
      ]);
      pe.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 32, 0.32, 10, false), tira));
    }
    const pino = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), tira);
    pino.position.set(0, 3.6, 1.0);
    pe.add(pino);
    pe.scale.x = k; // o pé esquerdo é o direito espelhado
    pe.position.x = k * 2.9;
    pe.rotation.z = k * -0.08;
    plano.add(pe);
  }
  // o espelho vira as faces: o material dos dois lados resolve
  plano.traverse((o) => { if (o.isMesh) [o.material].flat().forEach((m) => { m.side = THREE.DoubleSide; }); });
  plano.position.z = -0.6;
  return deita(plano);
}

/** a peça de cada serviço que não é a caixa (o id do serviço em src/config.js) */
export const OBJETOS = { mochila: criaMochila, blusa: criaBlusa, capacete: criaCapacete, chinelo: criaChinelo };
