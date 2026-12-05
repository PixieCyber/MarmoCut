// Otimizador de plano de corte 2D (corte guilhotina) para chapas de pedra.
// Todas as medidas internas em milímetros (inteiros).
//
// Estratégia: testa várias combinações de ordenação das peças, regra de encaixe
// e regra de divisão do espaço livre, e fica com a melhor:
//   1) menos chapas;  2) maior sobra única reaproveitável na última chapa.
//
// A espessura do disco (kerf) é tratada inflando cada peça em `kerf` mm.

const SORTS = {
    area: (a, b) => b.w * b.h - a.w * a.h,
    maiorLado: (a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || b.w * b.h - a.w * a.h,
    largura: (a, b) => b.w - a.w || b.h - a.h,
    altura: (a, b) => b.h - a.h || b.w - a.w,
    perimetro: (a, b) => b.w + b.h - (a.w + a.h),
};
// Menor pontuação = melhor encaixe.
const FITS = {
    area: (r, pw, ph) => [r.w * r.h - pw * ph, Math.min(r.w - pw, r.h - ph)],
    ladoCurto: (r, pw, ph) => [Math.min(r.w - pw, r.h - ph), Math.max(r.w - pw, r.h - ph)],
    ladoLongo: (r, pw, ph) => [Math.max(r.w - pw, r.h - ph), Math.min(r.w - pw, r.h - ph)],
};
// true => corte horizontal primeiro (retângulo de cima ocupa toda a largura).
const SPLITS = {
  eixoCurto: (rw, rh) => rw <= rh,
  eixoLongo: (rw, rh) => rw > rh,
  horizontal: () => true,
  vertical: () => false,
};
function cmp(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

function expandItems(pieces) {
  const items = [];
  for (const p of pieces) {
    for (let i = 1; i <= p.qty; i++) {
      items.push({ pid: p.id, label: p.label, w: p.width, h: p.height, rotate: !!p.rotate, n: i, of: p.qty });
    }
  }
  return items;
}

function pack(items, usableW, usableH, kerf, fitFn, splitFn) {
  const sheets = [];
  const open = () => {
    const s = { free: [{ x: 0, y: 0, w: usableW + kerf, h: usableH + kerf }], placed: [] };
    sheets.push(s);
    return s;
  };
const findBest = (list, item) => {
    let best = null;
    list.forEach((sheet, si) => {
      sheet.free.forEach((r, fi) => {
        for (const rot of item.rotate && item.w !== item.h ? [false, true] : [false]) {
          const pw = (rot ? item.h : item.w) + kerf;
          const ph = (rot ? item.w : item.h) + kerf;
          if (pw > r.w || ph > r.h) continue;
          const score = fitFn(r, pw, ph);
          if (!best || cmp(score, best.score) < 0) best = { si, fi, rot, pw, ph, score };
        }
      });
    });
    return best;
  };

  for (const item of items) {
    let best = findBest(sheets, item);
    if (!best) {
      open();
      best = findBest([sheets[sheets.length - 1]], item);
      if (!best) return null; // não cabe nem em chapa nova
      best.si = sheets.length - 1;
    }
    const sheet = sheets[best.si];
    const r = sheet.free[best.fi];
    sheet.placed.push({
      pid: item.pid,
      label: item.label,
      n: item.n,
      of: item.of,
      x: r.x,
      y: r.y,
      w: best.rot ? item.h : item.w,
      h: best.rot ? item.w : item.h,
      rotated: best.rot,
    });
    const rw = r.w - best.pw;
    const rh = r.h - best.ph;
    const horiz = splitFn(rw, rh);
    const next = [];
    if (horiz) {
      if (rw > 0) next.push({ x: r.x + best.pw, y: r.y, w: rw, h: best.ph });
      if (rh > 0) next.push({ x: r.x, y: r.y + best.ph, w: r.w, h: rh });
    } else {
      if (rw > 0) next.push({ x: r.x + best.pw, y: r.y, w: rw, h: r.h });
      if (rh > 0) next.push({ x: r.x, y: r.y + best.ph, w: best.pw, h: rh });
    }
    sheet.free.splice(best.fi, 1, ...next);
  }
  return sheets;
}

/**
 * Algoritmos disponíveis. Cada um define a regra de encaixe usada;
 * todos testam as 5 ordenações de peças e as 4 regras de divisão.
 * 'auto' testa todos e fica com o melhor resultado.
 */
export const ALGORITMOS = {
  auto: { label: 'Automático (melhor de todos)', fits: ['area', 'ladoCurto', 'ladoLongo'] },
  area: { label: 'Melhor área', fits: ['area'] },
  ladoCurto: { label: 'Lado curto', fits: ['ladoCurto'] },
  ladoLongo: { label: 'Lado longo', fits: ['ladoLongo'] },
};

function largestOffcut(sheet, kerf) {
  let m = 0;
  for (const r of sheet.free) {
    const w = r.w - kerf;
    const h = r.h - kerf;
    if (w > 0 && h > 0) m = Math.max(m, w * h);
  }
  return m;
}

/**
 * @param {{ sheet:{width:number,height:number}, pieces:Array<{id:string,label:string,width:number,height:number,qty:number,rotate:boolean}>, kerf:number, trim:number }} input
 *   medidas em mm (inteiros)
 */
export function optimize({ sheet, pieces, kerf = 0, trim = 0, algorithm = 'auto' }) {
  const usableW = sheet.width - 2 * trim;
  const usableH = sheet.height - 2 * trim;
  const algo = ALGORITMOS[algorithm] ? algorithm : 'auto';
  const result = { algorithm: algo, sheets: [], unplaced: [], pieceArea: 0, sheetArea: 0, sheetCount: 0, utilization: 0 };
  if (usableW <= 0 || usableH <= 0) {
    result.error = 'A margem de refilo é maior que a chapa.';
    return result;
  }

  const items = [];
  for (const it of expandItems(pieces.filter((p) => p.width > 0 && p.height > 0 && p.qty > 0))) {
    const fits =
      (it.w <= usableW && it.h <= usableH) || (it.rotate && it.h <= usableW && it.w <= usableH);
    if (fits) items.push(it);
    else result.unplaced.push(it);
  }
  if (!items.length) return result;

  let best = null;
  for (const sortFn of Object.values(SORTS)) {
    const ordered = [...items].sort(sortFn);
    for (const fitName of ALGORITMOS[algo].fits) {
      const fitFn = FITS[fitName];
      for (const splitFn of Object.values(SPLITS)) {
        const sheets = pack(ordered, usableW, usableH, kerf, fitFn, splitFn);
        if (!sheets) continue;
        const score = [sheets.length, -largestOffcut(sheets[sheets.length - 1], kerf)];
        if (!best || cmp(score, best.score) < 0) best = { sheets, score };
      }
    }
  }
  if (!best) return result;

  const sheetArea = sheet.width * sheet.height;
  result.sheets = best.sheets.map((s, i) => {
    const placed = s.placed.map((p) => ({ ...p, x: p.x + trim, y: p.y + trim }));
    const used = placed.reduce((a, p) => a + p.w * p.h, 0);
    const offcuts = s.free
      .map((r) => ({ x: r.x + trim, y: r.y + trim, w: r.w - kerf, h: r.h - kerf }))
      .filter((r) => r.w >= 50 && r.h >= 50);
    return {
      index: i + 1,
      placed,
      offcuts,
      usedArea: used,
      utilization: used / sheetArea,
    };
  });
  result.sheetCount = result.sheets.length;
  result.pieceArea = result.sheets.reduce((a, s) => a + s.usedArea, 0);
  result.sheetArea = sheetArea * result.sheetCount;
  result.utilization = result.pieceArea / result.sheetArea;
  return result;
}

/**
 * Roda cada algoritmo com os mesmos dados e devolve um resumo para comparação.
 * O melhor resultado (menos chapas, depois maior aproveitamento) vem marcado com best: true.
 */
export function compareAlgorithms(input) {
  const rows = Object.entries(ALGORITMOS)
    .filter(([id]) => id !== 'auto')
    .map(([id, def]) => {
      const r = optimize({ ...input, algorithm: id });
      const last = r.sheets[r.sheets.length - 1];
      const maiorSobra = last ? Math.max(0, ...last.offcuts.map((o) => o.w * o.h)) : 0;
      return { id, label: def.label, sheetCount: r.sheetCount, utilization: r.utilization, maiorSobra, best: false };
    });
  const valid = rows.filter((r) => r.sheetCount > 0);
  if (valid.length) {
    valid.sort((a, b) => a.sheetCount - b.sheetCount || b.utilization - a.utilization || b.maiorSobra - a.maiorSobra);
    valid[0].best = true;
  }
  return rows;
}