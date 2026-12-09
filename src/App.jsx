import { useMemo, useState } from 'react';
import { ALGORITMOS, compareAlgorithms, optimize } from './optimizer.js';
import useProjetos from './useProjetos.js';
import ProjetosPanel from './components/ProjetosPanel.jsx';
import PedidoForm from './components/PedidoForm.jsx';
import ChapaForm from './components/ChapaForm.jsx';
import PecasForm from './components/PecasForm.jsx';
import BackupBar from './components/BackupBar.jsx';
import Resumo from './components/Resumo.jsx';
import Comparacao from './components/Comparacao.jsx';
import ListaPecas from './components/ListaPecas.jsx';
import PlanoChapa from './components/PlanoChapa.jsx';
import { exportarCsv } from './exportCsv.js';
import { cm, m2, mm, pct, uid } from './units.js';

export default function App() {
  const { projetos, aberto, abrir, criar, duplicar, excluir, editar, adicionar } = useProjetos();
  const { config, pieces, algoritmo } = aberto;
  const [aba, setAba] = useState(0);

  // Ao trocar de projeto, volta para a primeira aba.
  const comAbaZero = (fn) => (...args) => {
    setAba(0);
    fn(...args);
  };

  const mudarNome = (nome) => editar(() => ({ nome }));
  const mudarPedido = (campo, valor) => editar((p) => ({ pedido: { ...p.pedido, [campo]: valor } }));
  const mudarConfig = (campo, valor) => editar((p) => ({ config: { ...p.config, [campo]: valor } }));
  const setAlgoritmo = (id) => editar(() => ({ algoritmo: id }));

  const adicionarPeca = () =>
    editar((p) => ({
      pieces: [
        ...p.pieces,
        { id: uid(), label: `Peça ${p.pieces.length + 1}`, width: 50, height: 30, qty: 1, rotate: true },
      ],
    }));

  const atualizarPeca = (id, mudancas) =>
    editar((p) => ({ pieces: p.pieces.map((x) => (x.id === id ? { ...x, ...mudancas } : x)) }));

  const removerPeca = (id) => editar((p) => ({ pieces: p.pieces.filter((x) => x.id !== id) }));

  const importarPecas = (novas) => editar((p) => ({ pieces: [...p.pieces, ...novas] }));

  const entrada = useMemo(
    () => ({
      sheet: { width: mm(config.largura), height: mm(config.altura) },
      kerf: mm(config.disco),
      trim: mm(config.refilo),
      pieces: pieces.map((p) => ({
        ...p,
        width: mm(p.width),
        height: mm(p.height),
        qty: Math.max(0, Math.floor(Number(p.qty) || 0)),
      })),
    }),
    [config, pieces],
  );

  const resultado = useMemo(() => optimize({ ...entrada, algorithm: algoritmo }), [entrada, algoritmo]);
  const comparacao = useMemo(() => compareAlgorithms(entrada), [entrada]);

  const abaAtual = Math.min(aba, Math.max(0, resultado.sheets.length - 1));
  const plano = resultado.sheets[abaAtual];
  const { pedido } = aberto;

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>MarmoCut</h1>
          <p>Plano de corte para chapas de pedra</p>
        </div>
        <div className="actions">
          <button className="ghost" disabled={!resultado.sheetCount} onClick={() => exportarCsv(resultado)}>
            Exportar CSV
          </button>
          <button disabled={!resultado.sheetCount} onClick={() => window.print()}>
            Imprimir / PDF
          </button>
        </div>
      </header>

      <main className="layout">
        <aside className="panel no-print">
          <ProjetosPanel
            projetos={projetos}
            abertoId={aberto.id}
            onAbrir={comAbaZero(abrir)}
            onCriar={comAbaZero(criar)}
            onDuplicar={comAbaZero(duplicar)}
            onExcluir={comAbaZero(excluir)}
          />
          <PedidoForm projeto={aberto} onNome={mudarNome} onPedido={mudarPedido} />
          <ChapaForm config={config} onChange={mudarConfig} />
          <PecasForm
            pieces={pieces}
            onAdd={adicionarPeca}
            onUpdate={atualizarPeca}
            onRemove={removerPeca}
          />
          <BackupBar
            projetos={projetos}
            onRestaurar={comAbaZero(adicionar)}
            onImportarPecas={importarPecas}
          />
        </aside>

        <section className="result">
          <div className="print-only">
            <h1>{aberto.nome}</h1>
            <p>
              {pedido.cliente && `Cliente: ${pedido.cliente} · `}
              {pedido.numero && `Pedido ${pedido.numero} · `}
              {pedido.data && `Data: ${new Date(pedido.data + 'T12:00').toLocaleDateString('pt-BR')} · `}
              {pedido.prazo && `Prazo: ${new Date(pedido.prazo + 'T12:00').toLocaleDateString('pt-BR')} · `}
              Material: {config.nome}
            </p>
            {pedido.obs && <p>{pedido.obs}</p>}
          </div>

          {resultado.error && <div className="alert">{resultado.error}</div>}

          {resultado.unplaced.length > 0 && (
            <div className="alert">
              {resultado.unplaced.length} peça(s) não cabem na chapa:{' '}
              {[...new Set(resultado.unplaced.map((u) => `${u.label} (${cm(u.w)} × ${cm(u.h)})`))].join(', ')}
            </div>
          )}

          <Resumo resultado={resultado} areaChapa={entrada.sheet.width * entrada.sheet.height} preco={config.preco} />

          <div className="toolbar no-print">
            <label className="field">
              Algoritmo
              <select value={algoritmo} onChange={(e) => setAlgoritmo(e.target.value)}>
                {Object.entries(ALGORITMOS).map(([id, def]) => (
                  <option key={id} value={id}>
                    {def.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="no-print">
            <Comparacao linhas={comparacao} ativo={algoritmo} onEscolher={setAlgoritmo} />
          </div>

          {resultado.sheetCount > 0 && (
            <>
              <div className="tabs" role="tablist">
                {resultado.sheets.map((s, i) => (
                  <button
                    key={s.index}
                    role="tab"
                    aria-selected={i === abaAtual}
                    className={i === abaAtual ? 'tab on' : 'tab'}
                    onClick={() => setAba(i)}
                  >
                    Chapa {s.index} <small>{pct(s.utilization)}</small>
                  </button>
                ))}
              </div>

              <PlanoChapa chapa={entrada.sheet} plano={plano} refilo={entrada.trim} />
              <p className="caption">
                Aproveitamento {pct(plano.utilization)} · {plano.placed.length} peças · área aproveitada{' '}
                {m2(plano.usedArea)} m²
              </p>
            </>
          )}

          {!resultado.sheetCount && !resultado.error && (
            <div className="empty">Adicione peças para gerar o plano de corte.</div>
          )}

          <ListaPecas pieces={pieces} />
        </section>
      </main>
    </div>
  );
}
