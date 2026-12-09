// A caixa de tênis em 3D, feita em código (cm): o corpo com a arte do serviço nas laterais e a tampa com o logo.
// Ela toma o lugar do pote no roteiro: aparece no hero, desce girando pelo mural, desliza pela onda deixando a faixa
// e cai no palco dos serviços, vista de cima, trocando a arte a cada serviço.
import * as THREE from 'three';
import { CAIXA } from '../config.js';

const papel = { roughness: 0.55, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.45 };

/** lateral, arte e tampa: as texturas do serviço; ladoTampa: o texto da lateral da tampa (o mesmo para todos) */
export function criaCaixa({ lateral, arte, tampa, ladoTampa }) {
  const { largura: L, profundidade: P, altura: A, tampa: T, folga: F } = CAIXA;
  const caixa = new THREE.Group();

  const frente = new THREE.MeshPhysicalMaterial({ ...papel, map: lateral });
  const ponta = new THREE.MeshPhysicalMaterial({ ...papel, map: arte });
  const fundo = new THREE.MeshStandardMaterial({ color: CAIXA.corFundo, roughness: 0.85 });
  // a ordem das faces do BoxGeometry: +x, −x, +y, −y, +z (frente), −z (trás)
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(L, A, P), [ponta, ponta, fundo, fundo, frente, frente]);
  caixa.add(corpo);

  const lado = new THREE.MeshPhysicalMaterial({ ...papel, map: ladoTampa, clearcoat: 0.4, envMapIntensity: 0.7 });
  const ladoCurto = new THREE.MeshPhysicalMaterial({ ...papel, color: CAIXA.corTampa, clearcoat: 0.4, envMapIntensity: 0.7 });
  // o topo reflete pouco: visto de cima, verniz forte deixava a tampa cinza
  const topo = new THREE.MeshPhysicalMaterial({ map: tampa, roughness: 0.6, clearcoat: 0.22, clearcoatRoughness: 0.6, envMapIntensity: 0.45 });
  const tampaMalha = new THREE.Mesh(
    new THREE.BoxGeometry(L + F * 2, T, P + F * 2),
    [ladoCurto, ladoCurto, topo, fundo, lado, lado],
  );
  tampaMalha.position.y = A / 2 - T / 2 + 0.12; // a tampa fica um tiquinho acima do corpo
  caixa.add(tampaMalha);

  caixa.userData = {
    /** troca a arte do serviço (as laterais, as pontas e o topo da tampa) */
    aplica({ lateral: l, arte: a, tampa: t }) {
      frente.map = l; ponta.map = a; topo.map = t;
    },
    chave: () => `${frente.map?.id}|${ponta.map?.id}|${topo.map?.id}`,
  };
  return caixa;
}
