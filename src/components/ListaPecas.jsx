// Tabela com todas as peças cadastradas. Só aparece na impressão (classe "print-only").
const fmt = (v) => Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 2 });

export default function ListaPecas({ pieces }) {
  // Ignora linhas incompletas (sem medida ou com quantidade zero).
  const lista = pieces.filter((p) => Number(p.width) > 0 && Number(p.height) > 0 && Number(p.qty) > 0);
  if (!lista.length) return null;

  // cm × cm dá cm². Dividir por 10.000 converte para m².
  const areaM2 = (p) => (Number(p.width) * Number(p.height) * Number(p.qty)) / 10000;
  const totalPecas = lista.reduce((soma, p) => soma + Number(p.qty), 0);
  const totalArea = lista.reduce((soma, p) => soma + areaM2(p), 0);

  return (
    <div className="print-only lista-pecas">
      <h2>Lista de peças</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Peça</th>
            <th className="num">Largura (cm)</th>
            <th className="num">Altura (cm)</th>
            <th className="num">Qtd</th>
            <th>Girar</th>
            <th className="num">Área (m²)</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((p, i) => (
            <tr key={p.id}>
              <td>{i + 1}</td>
              <td>{p.label}</td>
              <td className="num">{fmt(p.width)}</td>
              <td className="num">{fmt(p.height)}</td>
              <td className="num">{fmt(p.qty)}</td>
              <td>{p.rotate ? 'Sim' : 'Não'}</td>
              <td className="num">{fmt(areaM2(p))}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="4">Total</td>
            <td className="num">{fmt(totalPecas)}</td>
            <td />
            <td className="num">{fmt(totalArea)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}