import { brl, m2, pct } from '../units.js';

export default function Resumo({ resultado, areaChapa, preco }) {
  // areaChapa e as áreas do resultado estão em mm². Dividir por 1.000.000 dá m².
  const custoChapas = ((resultado.sheetCount * areaChapa) / 1e6) * (Number(preco) || 0);
  const custoAproveitado = (resultado.pieceArea / 1e6) * (Number(preco) || 0);

  return (
    <div className="stats">
      <div>
        <span>Chapas</span>
        <b>{resultado.sheetCount}</b>
      </div>
      <div>
        <span>Aproveitamento</span>
        <b>{resultado.sheetCount ? pct(resultado.utilization) : '—'}</b>
      </div>
      <div>
        <span>Peças</span>
        <b>{m2(resultado.pieceArea)} m²</b>
      </div>
      <div>
        <span>Custo das chapas</span>
        <b>{brl(custoChapas)}</b>
      </div>
      <div>
        <span>Custo do aproveitado</span>
        <b>{brl(custoAproveitado)}</b>
      </div>
    </div>
  );
}