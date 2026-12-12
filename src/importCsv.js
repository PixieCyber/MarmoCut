import { uid } from './units.js';

// Separa o texto em registros e células. Aceita células entre aspas ("Bancada, cozinha"),
// aspas duplas dentro das aspas ("") e quebras de linha dentro das aspas.
// Devolve registros: cada um é uma lista de { texto, aspas }.
function separar(conteudo, sep) {
  const registros = [];
  let atual = [];
  let cel = '';
  let aspas = false;
  let teveAspas = false;
  const fechaCelula = () => {
    atual.push({ texto: cel, aspas: teveAspas });
    cel = '';
    teveAspas = false;
  };
  const fechaRegistro = () => {
    fechaCelula();
    if (atual.some((c) => c.texto.trim() !== '' || c.aspas)) registros.push(atual);
    atual = [];
  };
  for (let i = 0; i < conteudo.length; i++) {
    const ch = conteudo[i];
    if (aspas) {
      if (ch === '"' && conteudo[i + 1] === '"') {
        cel += '"';
        i++;
      } else if (ch === '"') aspas = false;
      else cel += ch;
    } else if (ch === '"' && cel.trim() === '') {
      aspas = true;
      teveAspas = true;
      cel = '';
    } else if (ch === sep) fechaCelula();
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && conteudo[i + 1] === '\n') i++;
      fechaRegistro();
    } else cel += ch;
  }
  fechaRegistro();
  return registros;
}

// Descobre o separador olhando as primeiras linhas (fora das aspas): vence o que mais aparece.
// Em empate, vale a ordem ; depois tab depois vírgula.
export function detectarSeparador(conteudo) {
  const amostra = conteudo.split(/\r?\n/).filter((l) => l.trim()).slice(0, 5);
  const contagem = { ';': 0, '\t': 0, ',': 0 };
  for (const linha of amostra) {
    let aspas = false;
    for (const ch of linha) {
      if (ch === '"') aspas = !aspas;
      else if (!aspas && ch in contagem) contagem[ch]++;
    }
  }
  return [';', '\t', ','].reduce((melhor, s) => (contagem[s] > contagem[melhor] ? s : melhor), ';');
}

// Lê um CSV de peças: Nome; Largura; Altura; Quantidade; Girar  (medidas em cm).
// Devolve { pecas, erros }. Linhas com problema são puladas e explicadas em "erros".
export function lerPecasCsv(conteudo) {
  const pecas = [];
  const erros = [];
  const texto = String(conteudo).replace(/^\uFEFF/, '');
  if (!texto.trim()) return { pecas, erros: ['O arquivo está vazio.'] };

  const sep = detectarSeparador(texto);
  const registros = separar(texto, sep);

  registros.forEach((reg, i) => {
    const col = reg.map((c) => c.texto.trim());
    const [nome, , , qtd, girar] = col;
    // Vírgula decimal vale quando o separador não é vírgula, ou quando a célula veio entre aspas.
    const num = (idx) => {
      const c = reg[idx];
      if (!c || c.texto.trim() === '') return NaN;
      const limpo = c.texto.trim();
      return Number(sep !== ',' || c.aspas ? limpo.replace(',', '.') : limpo);
    };

    // Se a largura da primeira linha não é número, é o cabeçalho: pula.
    if (i === 0 && Number.isNaN(num(1))) return;

    const width = num(1);
    const height = num(2);
    const qty = qtd === undefined || qtd === '' ? 1 : num(3);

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
