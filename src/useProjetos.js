import { useEffect, useRef, useState } from 'react';
import { comNovosIds } from './backup.js';
import { duplicarProjeto, novoProjeto, projetoExemplo } from './projects.js';
import { carregar, salvar } from './storage.js';

// Hook próprio: guarda a lista de projetos, qual está aberto, e salva tudo sozinho no navegador.
export default function useProjetos() {
  const [dados, setDados] = useState(() => {
    const salvo = carregar();
    if (salvo) return salvo;
    const exemplo = projetoExemplo();
    return { abertoId: exemplo.id, projetos: [exemplo] };
  });
  const avisou = useRef(false);

  // Roda depois de toda mudança em "dados": é o salvamento automático.
  // Se o navegador recusar (espaço cheio, modo privado), avisa uma vez só.
  useEffect(() => {
    if (!salvar(dados) && !avisou.current) {
      avisou.current = true;
      window.alert('Não foi possível salvar no navegador. Baixe um backup agora para não perder seus projetos.');
    }
  }, [dados]);

  const aberto = dados.projetos.find((p) => p.id === dados.abertoId) ?? dados.projetos[0];

  const abrir = (id) => setDados((d) => ({ ...d, abertoId: id }));

  const criar = () =>
    setDados((d) => {
      const p = novoProjeto(`Projeto ${d.projetos.length + 1}`);
      return { abertoId: p.id, projetos: [p, ...d.projetos] };
    });

  const duplicar = (id) =>
    setDados((d) => {
      const original = d.projetos.find((p) => p.id === id);
      if (!original) return d;
      const copia = duplicarProjeto(original);
      return { abertoId: copia.id, projetos: [copia, ...d.projetos] };
    });

  const excluir = (id) =>
    setDados((d) => {
      let projetos = d.projetos.filter((p) => p.id !== id);
      if (!projetos.length) projetos = [novoProjeto('Projeto 1')];
      const abertoId = projetos.some((p) => p.id === d.abertoId) ? d.abertoId : projetos[0].id;
      return { abertoId, projetos };
    });

  // "fn" recebe o projeto aberto e devolve só o que mudou. Ex.: editar((p) => ({ nome: 'Cozinha' }))
  const editar = (fn) =>
    setDados((d) => ({
      ...d,
      projetos: d.projetos.map((p) =>
        p.id === d.abertoId ? { ...p, ...fn(p), atualizadoEm: new Date().toISOString() } : p,
      ),
    }));

  // Junta os projetos de um backup aos que já existem, sem apagar nada.
  const adicionar = (novos) =>
    setDados((d) => {
      const lista = comNovosIds(novos);
      return { abertoId: lista[0].id, projetos: [...lista, ...d.projetos] };
    });

  return { projetos: dados.projetos, aberto, abrir, criar, duplicar, excluir, editar, adicionar };
}