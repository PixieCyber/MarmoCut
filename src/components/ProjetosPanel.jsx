export default function ProjetosPanel({ projetos, abertoId, onAbrir, onCriar, onDuplicar, onExcluir }) {
  const excluir = (p) => {
    if (window.confirm(`Excluir o projeto "${p.nome}"? Essa ação não pode ser desfeita.`)) onExcluir(p.id);
  };

  return (
    <section>
      <div className="sec-head">
        <h2>Projetos</h2>
        <button className="small" onClick={onCriar}>
          + Novo
        </button>
      </div>

      <ul className="projetos">
        {projetos.map((p) => (
          <li key={p.id} className={p.id === abertoId ? 'proj on' : 'proj'}>
            <button className="proj-nome" onClick={() => onAbrir(p.id)}>
              <b>{p.nome}</b>
              <small>
                {p.pedido.cliente || 'sem cliente'} · {new Date(p.atualizadoEm).toLocaleDateString('pt-BR')}
              </small>
            </button>
            <button className="icon" aria-label={`Duplicar ${p.nome}`} title="Duplicar" onClick={() => onDuplicar(p.id)}>
              ⧉
            </button>
            <button className="icon" aria-label={`Excluir ${p.nome}`} title="Excluir" onClick={() => excluir(p)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}