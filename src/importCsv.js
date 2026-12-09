import { uid } from './units.js';

const paraNumero = (txt, virgulaDecimal) => {
  const limpo = String(txt).trim();
  if (!limpo) return NaN;
  return Number(virgulaDecimal ? limpo.replace(',', '.') : limpo);
};

// Lê um CSV de peças: Nome; Largura; Altura; Quantidade; Girar  (medidas em cm).
// Devolve { pecas, erros }. Linhas com problema são puladas e explicadas em "erros".
export function lerPecasCsv(conteudo) {
  const linhas = conteudo
    .replace(/^\ufeff/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const pecas = [];
  const erros = [];
  if (!linhas.length) return { pecas, erros: ['O arquivo está vazio.'] };

  // Descobre o separador olhando a primeira linha.
  const sep = linhas[0].includes(';') ? ';' : linhas[0].includes('\t') ? '\t' : ',';
  const virgulaDecimal = sep !== ',';

  linhas.forEach((linha, i) => {
    const col = linha.split(sep).map((c) => c.trim());
    const [nome, larg, alt, qtd, girar] = col;

    // Se a largura da primeira linha não é número, é o cabeçalho: pula.
    if (i === 0 && Number.isNaN(paraNumero(larg ?? '', virgulaDecimal))) return;

    const width = paraNumero(larg ?? '', virgulaDecimal);
    const height = paraNumero(alt ?? '', virgulaDecimal);
    const qty = qtd === undefined || qtd === '' ? 1 : paraNumero(qtd, virgulaDecimal);

    if (!(width > 0) || !(height > 0)) {
      erros.push(`Linha ${i + 1}: largura e altura precisam ser números maiores que zero.`);
      return;
    }
    if (!Number.isInteger(qty) || qty < 1) {
      erros.push(`Linha ${i + 1}: a quantidade precisa ser um número inteiro maior que zero.`);
      return;
    }

    const naoGira = ['nao', 'não', 'n', '0', 'false'].includes((girar ?? '').toLowerCase());
    pecas.push({ id: uid(), label: nome || `Peça ${pecas.length + 1}`, width, height, qty, rotate: !naoGira });
  });

  if (!pecas.length && !erros.length) erros.push('Nenhuma peça encontrada no arquivo.');
  return { pecas, erros };
}