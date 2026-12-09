import { ALGORITMOS } from './optimizer.js';
import { uid } from './units.js';

// Valores iniciais de um projeto novo.
export const CONFIG_PADRAO = { nome: 'Granito', largura: 300, altura: 160, preco: 450, disco: 0.4, refilo: 1 };
export const PEDIDO_VAZIO = { cliente: '', numero: '', data: '', prazo: '', obs: '' };

const agora = () => new Date().toISOString();

// Cria um projeto vazio. "clienteId" fica reservado para a ligação futura com o MarmorePro.
export function novoProjeto(nome = 'Novo projeto') {
  return {
    id: uid(),
    nome,
    criadoEm: agora(),
    atualizadoEm: agora(),
    clienteId: null,
    pedido: { ...PEDIDO_VAZIO },
    config: { ...CONFIG_PADRAO },
    pieces: [],
    algoritmo: 'auto',
  };
}
// Projeto de exemplo, para a tela já abrir com algo para ver.
export function projetoExemplo() {
  return {
    ...novoProjeto('Projeto de exemplo'),
    pieces: [
      { id: uid(), label: 'Bancada cozinha', width: 240, height: 62, qty: 1, rotate: false },
      { id: uid(), label: 'Ilha', width: 180, height: 90, qty: 1, rotate: false },
      { id: uid(), label: 'Frontão', width: 240, height: 10, qty: 2, rotate: true },
      { id: uid(), label: 'Lavatório', width: 80, height: 50, qty: 2, rotate: true },
      { id: uid(), label: 'Soleira', width: 100, height: 15, qty: 4, rotate: true },
      { id: uid(), label: 'Peitoril', width: 120, height: 20, qty: 3, rotate: true },
    ],
  };
}
// Cópia independente de um projeto, com ids novos.
export function duplicarProjeto(p) {
  return {
    ...structuredClone(p),
    id: uid(),
    nome: `${p.nome} (cópia)`,
    criadoEm: agora(),
    atualizadoEm: agora(),
    pieces: p.pieces.map((x) => ({ ...x, id: uid() })),
  };
}

const texto = (v, padrao = '') => (typeof v === 'string' ? v : padrao);
const numero = (v, padrao) => (v !== '' && v !== null && Number.isFinite(Number(v)) ? Number(v) : padrao);

// Recebe qualquer coisa vinda do navegador ou de um arquivo e devolve um projeto válido (ou null).
export function normalizarProjeto(bruto) {
  if (!bruto || typeof bruto !== 'object') return null;

  const config = bruto.config || {};
  const pedido = bruto.pedido || {};

  return {
    id: texto(bruto.id) || uid(),
    nome: texto(bruto.nome, 'Projeto sem nome') || 'Projeto sem nome',
    criadoEm: texto(bruto.criadoEm, agora()),
    atualizadoEm: texto(bruto.atualizadoEm, agora()),
    clienteId: bruto.clienteId ?? null,
    pedido: {
      cliente: texto(pedido.cliente),
      numero: texto(pedido.numero),
      data: texto(pedido.data),
      prazo: texto(pedido.prazo),
      obs: texto(pedido.obs),
    },
    config: {
      nome: texto(config.nome, CONFIG_PADRAO.nome),
      largura: numero(config.largura, CONFIG_PADRAO.largura),
      altura: numero(config.altura, CONFIG_PADRAO.altura),
      preco: numero(config.preco, CONFIG_PADRAO.preco),
      disco: numero(config.disco, CONFIG_PADRAO.disco),
      refilo: numero(config.refilo, CONFIG_PADRAO.refilo),
    },
    pieces: (Array.isArray(bruto.pieces) ? bruto.pieces : [])
      .filter((x) => x && typeof x === 'object')
      .map((x) => ({
        id: texto(x.id) || uid(),
        label: texto(x.label, 'Peça'),
        width: numero(x.width, 0),
        height: numero(x.height, 0),
        qty: numero(x.qty, 1),
        rotate: x.rotate === undefined ? true : Boolean(x.rotate),
      })),
    algoritmo: Object.hasOwn(ALGORITMOS, bruto.algoritmo) ? bruto.algoritmo : 'auto',
  };
}