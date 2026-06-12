import { database } from "./database";
import { createRevisoesForTarefa } from "./revisoesRepository";

export type Tarefa = {
  id: number;
  materia_id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  status: string;
  created_at: string;
  completed_at: string | null;
};

export function createTarefa(
  materiaId: number,
  title: string,
  description?: string,
  dueDate?: string
) {
  const createdAt = new Date().toISOString();

  const result = database.runSync(
    `
    INSERT INTO tarefas (
      materia_id,
      title,
      description,
      due_date,
      status,
      created_at,
      completed_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      materiaId,
      title,
      description ?? null,
      dueDate ?? null,
      "pendente",
      createdAt,
      null,
    ]
  );

  return result.lastInsertRowId;
}

export function getTarefasByMateria(materiaId: number) {
  const tarefas = database.getAllSync<Tarefa>(
    `
    SELECT * FROM tarefas
    WHERE materia_id = ?
    ORDER BY created_at DESC
    `,
    [materiaId]
  );

  return tarefas;
}

export function concluirTarefa(id: number) {
  const completedAt = new Date().toISOString();

  database.runSync(
    `
    UPDATE tarefas
    SET status = ?, completed_at = ?
    WHERE id = ?
    `,
    ["concluida", completedAt, id]
  );

  createRevisoesForTarefa(id);
}

export function reabrirTarefa(id: number) {
  database.runSync(
    `
    DELETE FROM revisoes
    WHERE tarefa_id = ?
    `,
    [id]
  );

  database.runSync(
    `
    UPDATE tarefas
    SET status = ?, completed_at = ?
    WHERE id = ?
    `,
    ["pendente", null, id]
  );
}

export function deleteTarefa(id: number) {
  database.runSync(
    `
    DELETE FROM revisoes
    WHERE tarefa_id = ?
    `,
    [id]
  );

  database.runSync(
    `
    DELETE FROM tarefas
    WHERE id = ?
    `,
    [id]
  );
}

export function updateTarefa(id: number, title: string) {
  database.runSync(
    `
    UPDATE tarefas
    SET title = ?
    WHERE id = ?
    `,
    [title, id]
  );
}