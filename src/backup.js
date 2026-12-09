import { duplicarProjeto, normalizarProjeto } from './projects.js';

export const VERSAO_BACKUP = 1;

// Transforma a lista de projetos no texto de um arquivo de backup.
export function gerarBackup(projetos) {
  return JSON.stringify(
    { app: 'marmocut', versao: VERSAO_BACKUP, exportadoEm: new Date().toISOString(), projetos },
    null,
    2,
  );
}

// Lê o texto de um backup. Se algo estiver errado, lança um Error com uma mensagem clara.
export function lerBackup(conteudo) {
  let dados;
  try {
    dados = JSON.parse(conteudo);
  } catch {
    throw new Error('O arquivo não é um backup válido do MarmoCut.');
  }

  if (!dados || dados.app !== 'marmocut' || !Array.isArray(dados.projetos)) {
    throw new Error('O arquivo não é um backup válido do MarmoCut.');
  }

  const projetos = dados.projetos.map(normalizarProjeto).filter(Boolean);
  if (!projetos.length) throw new Error('O backup não tem nenhum projeto.');
  return projetos;
}

// Dá novos ids aos projetos do backup, para nunca sobrescrever os que você já tem.
export const comNovosIds = (projetos) => projetos.map(duplicarComMesmoNome);

function duplicarComMesmoNome(p) {
  const copia = duplicarProjeto(p);
  return { ...copia, nome: p.nome, criadoEm: p.criadoEm, atualizadoEm: p.atualizadoEm };
}

// Baixa o backup como arquivo .json.
export function baixarBackup(projetos) {
  const data = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([gerarBackup(projetos)], { type: 'application/json' }));
  link.download = `marmocut-backup-${data}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}