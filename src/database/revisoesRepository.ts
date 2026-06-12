import { database } from "./database";

export type Revisao = {
  id: number;
  tarefa_id: number;
  review_date: string;
  status: string;
  cycle: string | null;
  days_after: number | null;
  created_at: string;
};

export type RevisaoComTarefa = {
  id: number;
  tarefa_id: number;
  task_title: string;
  review_date: string;
  status: string;
  cycle: string | null;
  days_after: number | null;
};

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString();
}

export function createRevisoesForTarefa(tarefaId: number) {
  const now = new Date();
  const createdAt = now.toISOString();

  const revisoes = [
    {
      cycle: "Revisão 1",
      daysAfter: 1,
    },
    {
      cycle: "Revisão 2",
      daysAfter: 3,
    },
    {
      cycle: "Revisão 3",
      daysAfter: 7,
    },
  ];

  revisoes.forEach((item) => {
    database.runSync(
      `
      INSERT INTO revisoes (
        tarefa_id,
        review_date,
        status,
        cycle,
        days_after,
        created_at
      )
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        tarefaId,
        addDays(now, item.daysAfter),
        "pendente",
        item.cycle,
        item.daysAfter,
        createdAt,
      ]
    );
  });
}

export function getRevisoesByMateria(materiaId: number) {
  const revisoes = database.getAllSync<RevisaoComTarefa>(
    `
    SELECT
      revisoes.id,
      revisoes.tarefa_id,
      tarefas.title as task_title,
      revisoes.review_date,
      revisoes.status,
      revisoes.cycle,
      revisoes.days_after
    FROM revisoes
    INNER JOIN tarefas ON tarefas.id = revisoes.tarefa_id
    WHERE tarefas.materia_id = ?
    ORDER BY revisoes.review_date ASC
    `,
    [materiaId]
  );

  return revisoes;
}

export function concluirRevisao(id: number) {
  database.runSync(
    `
    UPDATE revisoes
    SET status = ?
    WHERE id = ?
    `,
    ["concluida", id]
  );
}