// Converte 125 (mm) em "12,5" (cm), com vírgula, para o Excel em português abrir certo.
const emCm = (v) => String(v / 10).replace('.', ',');

export function exportarCsv(resultado) {
  const linhas = [['Chapa', 'Peça', 'Unidade', 'X (cm)', 'Y (cm)', 'Largura (cm)', 'Altura (cm)', 'Girada']];

  for (const chapa of resultado.sheets) {
    for (const p of chapa.placed) {
      linhas.push([
        chapa.index,
        p.label,
        `${p.n}/${p.of}`,
        emCm(p.x),
        emCm(p.y),
        emCm(p.w),
        emCm(p.h),
        p.rotated ? 'sim' : 'não',
      ]);
    }
  }

  const csv = linhas.map((l) => l.join(';')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  link.download = 'plano-de-corte.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}