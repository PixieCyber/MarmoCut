import NumberField from './NumberField.jsx';

export default function PecasForm({ pieces, onAdd, onUpdate, onRemove }) {
  return (
    <section>
      <div className="sec-head">
        <h2>Peças</h2>
        <button className="small" onClick={onAdd}>
          + Adicionar
        </button>
      </div>

      <div className="pieces">
        <div className="prow head">
          <span>Nome</span>
          <span>Larg.</span>
          <span>Alt.</span>
          <span>Qtd</span>
          <span title="Permitir girar 90°">Girar</span>
          <span />
        </div>

        {pieces.map((p) => (
          <div className="prow" key={p.id}>
            <input
              aria-label="Nome"
              value={p.label}
              onChange={(e) => onUpdate(p.id, { label: e.target.value })}
            />
            <NumberField
              aria-label="Largura"
              value={p.width}
              onChange={(v) => onUpdate(p.id, { width: v })}
            />
            <NumberField
              aria-label="Altura"
              value={p.height}
              onChange={(v) => onUpdate(p.id, { height: v })}
            />
            <NumberField
              aria-label="Quantidade"
              min={1}
              step={1}
              value={p.qty}
              onChange={(v) => onUpdate(p.id, { qty: v })}
            />
            <input
              type="checkbox"
              aria-label="Permitir girar"
              checked={p.rotate}
              onChange={(e) => onUpdate(p.id, { rotate: e.target.checked })}
            />
            <button className="icon" aria-label="Remover peça" onClick={() => onRemove(p.id)}>
              ×
            </button>
          </div>
        ))}
      </div>

      <p className="hint">
        Medidas em cm. Desmarque “Girar” nas peças que precisam seguir o sentido do veio.
      </p>
    </section>
  );
}