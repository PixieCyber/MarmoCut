import { useRef, useState } from 'react';
import { baixarBackup, lerBackup } from '../backup.js';
import { lerPecasCsv } from '../importCsv.js';

export default function BackupBar({ projetos, onRestaurar, onImportarPecas }) {
  const arquivoBackup = useRef(null);
  const [aviso, setAviso] = useState('');
  const arquivoCsv = useRef(null);

  // Lê o arquivo escolhido como texto e entrega ao "tratar".
  const ler = (evento, tratar) => {
    const arquivo = evento.target.files[0];
    evento.target.value = ''; // permite escolher o mesmo arquivo outra vez
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = () => {
      try {
        setAviso(tratar(String(leitor.result)));
      } catch (erro) {
        setAviso(erro.message);
      }
    };
    leitor.readAsText(arquivo);
  };

  const restaurar = (texto) => {
    const novos = lerBackup(texto);
    onRestaurar(novos);
    return `${novos.length} projeto(s) restaurado(s).`;
  };
    
  const importarPecas = (texto) => {
    const { pecas, erros } = lerPecasCsv(texto);
    if (pecas.length) onImportarPecas(pecas);
    const ok = pecas.length ? `${pecas.length} peça(s) importada(s). ` : '';
    return ok + erros.join(' ');
  };

  return (
    <section>
      <h2>Dados</h2>

      <div className="row wrap">
        <button className="small ghost" onClick={() => baixarBackup(projetos)}>
          Baixar backup
        </button>
        <button className="small ghost" onClick={() => arquivoCsv.current.click()}>
          Importar peças (CSV)
        </button>
        <button className="small ghost" onClick={() => arquivoBackup.current.click()}>
          Restaurar backup
        </button>
      </div>

      <input ref={arquivoBackup} type="file" accept=".json,application/json" hidden onChange={(e) => ler(e, restaurar)} />
      <input ref={arquivoCsv} type="file" accept=".csv,text/csv,text/plain" hidden onChange={(e) => ler(e, importarPecas)} />

      {aviso && <p className="hint">{aviso}</p>}
            <p className="hint">
        Seus projetos ficam salvos neste navegador. Baixe um backup de vez em quando para não perder nada.
        CSV: colunas Nome; Largura; Altura; Quantidade; Girar (medidas em cm).
      </p>
    </section>
  );
}