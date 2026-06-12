import { database } from "./database";

export type ResumoGeral = {
  total_concursos: number;
  total_materias: number;
  total_tarefas: number;
  revisoes_pendentes: number;
};

function getLoggedUserId() {
  const session = database.getFirstSync<{ user_id: number }>(
    `
    SELECT user_id FROM session
    WHERE id = 1
    `
  );

  return session?.user_id ?? null;
}

export function getResumoGeral() {
  const userId = getLoggedUserId();

  if (!userId) {
    return {
      total_concursos: 0,
      total_materias: 0,
      total_tarefas: 0,
      revisoes_pendentes: 0,
    };
  }

  const resumo = database.getFirstSync<ResumoGeral>(
    `
    SELECT
      (
        SELECT COUNT(*)
        FROM concursos
        WHERE user_id = ?
      ) as total_concursos,

      (
        SELECT COUNT(*)
        FROM materias
        INNER JOIN concursos ON concursos.id = materias.concurso_id
        WHERE concursos.user_id = ?
      ) as total_materias,

      (
        SELECT COUNT(*)
        FROM tarefas
        INNER JOIN materias ON materias.id = tarefas.materia_id
        INNER JOIN concursos ON concursos.id = materias.concurso_id
        WHERE concursos.user_id = ?
      ) as total_tarefas,

      (
        SELECT COUNT(*)
        FROM revisoes
        INNER JOIN tarefas ON tarefas.id = revisoes.tarefa_id
        INNER JOIN materias ON materias.id = tarefas.materia_id
        INNER JOIN concursos ON concursos.id = materias.concurso_id
        WHERE concursos.user_id = ?
        AND revisoes.status = 'pendente'
      ) as revisoes_pendentes
    `,
    [userId, userId, userId, userId]
  );

  return {
    total_concursos: resumo?.total_concursos ?? 0,
    total_materias: resumo?.total_materias ?? 0,
    total_tarefas: resumo?.total_tarefas ?? 0,
    revisoes_pendentes: resumo?.revisoes_pendentes ?? 0,
  };
}