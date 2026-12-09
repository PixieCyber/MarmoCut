export default function PedidoForm({ projeto, onNome, onPedido }) {
  const { pedido } = projeto;

  return (
    <section>
      <h2>Pedido</h2>

      <label className="field wide">
        Nome do projeto
        <input value={projeto.nome} onChange={(e) => onNome(e.target.value)} />
      </label>

      <div className="row">
        <label className="field">
          Cliente
          <input value={pedido.cliente} onChange={(e) => onPedido('cliente', e.target.value)} />
        </label>
        <label className="field">
          Nº do pedido
          <input value={pedido.numero} onChange={(e) => onPedido('numero', e.target.value)} />
        </label>
      </div>

      <div className="row">
        <label className="field">
          Data
          <input type="date" value={pedido.data} onChange={(e) => onPedido('data', e.target.value)} />
        </label>
        <label className="field">
          Prazo de entrega
          <input type="date" value={pedido.prazo} onChange={(e) => onPedido('prazo', e.target.value)} />
        </label>
      </div>

      <label className="field wide row-gap">
        Observações
        <textarea rows="2" value={pedido.obs} onChange={(e) => onPedido('obs', e.target.value)} />
      </label>
    </section>
  );
}