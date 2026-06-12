import { database } from "./database";

export type DesempenhoMateria = {
  total_tarefas: number;
  tarefas_concluidas: number;
  tarefas_pendentes: number;
  revisoes_pendentes: number;
};

export function getDesempenhoByMateria(materiaId: number) {
  const desempenho = database.getFirstSync<DesempenhoMateria>(
    `
    SELECT
      COUNT(tarefas.id) as total_tarefas,
      SUM(CASE WHEN tarefas.status = 'concluida' THEN 1 ELSE 0 END) as tarefas_concluidas,
      SUM(CASE WHEN tarefas.status = 'pendente' THEN 1 ELSE 0 END) as tarefas_pendentes,
      (
        SELECT COUNT(revisoes.id)
        FROM revisoes
        INNER JOIN tarefas as tarefas_revisao ON tarefas_revisao.id = revisoes.tarefa_id
        WHERE tarefas_revisao.materia_id = ?
        AND revisoes.status = 'pendente'
      ) as revisoes_pendentes
    FROM tarefas
    WHERE tarefas.materia_id = ?
    `,
    [materiaId, materiaId]
  );

  return {
    total_tarefas: desempenho?.total_tarefas ?? 0,
    tarefas_concluidas: desempenho?.tarefas_concluidas ?? 0,
    tarefas_pendentes: desempenho?.tarefas_pendentes ?? 0,
    revisoes_pendentes: desempenho?.revisoes_pendentes ?? 0,
  };
}

export function getAproveitamento(total: number, concluidas: number) {
  if (total === 0) {
    return 0;
  }

  return Math.round((concluidas / total) * 100);
}