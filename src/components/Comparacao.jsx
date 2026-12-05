import { m2, pct } from '../units.js';

export default function Comparacao({ linhas, ativo, onEscolher }) {
  if (!linhas.length) return null;

  return (
    <table className="compare">
      <thead>
        <tr>
          <th>Algoritmo</th>
          <th>Chapas</th>
          <th>Aproveitamento</th>
          <th>Maior sobra</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {linhas.map((l) => (
          <tr key={l.id} className={l.id === ativo ? 'on' : ''}>
            <td>
              {l.label}
              {l.best && <span className="badge">melhor</span>}
            </td>
            <td>{l.sheetCount || '—'}</td>
            <td>{l.sheetCount ? pct(l.utilization) : '—'}</td>
            <td>{l.sheetCount ? `${m2(l.maiorSobra)} m²` : '—'}</td>
            <td>
              <button className="small ghost" onClick={() => onEscolher(l.id)}>
                Usar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}