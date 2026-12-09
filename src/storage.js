import { normalizarProjeto } from './projects.js';

const CHAVE = 'marmocut:v1';

// Lê os projetos do navegador. Devolve null se não houver nada ou se estiver corrompido.
export function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return null;

    const dados = JSON.parse(bruto);
    const projetos = (Array.isArray(dados.projetos) ? dados.projetos : []).map(normalizarProjeto).filter(Boolean);
    if (!projetos.length) return null;

    const abertoId = projetos.some((p) => p.id === dados.abertoId) ? dados.abertoId : projetos[0].id;
    return { abertoId, projetos };
  } catch {
    return null;
  }
}

// Guarda tudo no navegador. Devolve false se não conseguiu (por exemplo, espaço cheio).
export function salvar({ abertoId, projetos }) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ versao: 1, abertoId, projetos }));
    return true;
  } catch {
    return false;
  }
}