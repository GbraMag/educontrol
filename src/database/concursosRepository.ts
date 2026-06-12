import { database } from "./database";

export type Concurso = {
  id: number;
  user_id: number | null;
  name: string;
  description: string | null;
  created_at: string;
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

export function createConcurso(name: string, description?: string) {
  const createdAt = new Date().toISOString();
  const userId = getLoggedUserId();

  if (!userId) {
    throw new Error("Usuário não encontrado.");
  }

  const result = database.runSync(
    `
    INSERT INTO concursos (user_id, name, description, created_at)
    VALUES (?, ?, ?, ?)
    `,
    [userId, name, description ?? null, createdAt]
  );

  return result.lastInsertRowId;
}

export function getConcursos() {
  const userId = getLoggedUserId();

  if (!userId) {
    return [];
  }

  const concursos = database.getAllSync<Concurso>(
    `
    SELECT * FROM concursos
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    [userId]
  );

  return concursos;
}

export function updateConcurso(id: number, name: string) {
  const userId = getLoggedUserId();

  if (!userId) {
    return;
  }

  database.runSync(
    `
    UPDATE concursos
    SET name = ?
    WHERE id = ? AND user_id = ?
    `,
    [name, id, userId]
  );
}

export function deleteConcurso(id: number) {
  const userId = getLoggedUserId();

  if (!userId) {
    return;
  }

  database.runSync(
    `
    DELETE FROM revisoes
    WHERE tarefa_id IN (
      SELECT tarefas.id
      FROM tarefas
      INNER JOIN materias ON materias.id = tarefas.materia_id
      INNER JOIN concursos ON concursos.id = materias.concurso_id
      WHERE concursos.id = ?
      AND concursos.user_id = ?
    )
    `,
    [id, userId]
  );

  database.runSync(
    `
    DELETE FROM tarefas
    WHERE materia_id IN (
      SELECT materias.id
      FROM materias
      INNER JOIN concursos ON concursos.id = materias.concurso_id
      WHERE concursos.id = ?
      AND concursos.user_id = ?
    )
    `,
    [id, userId]
  );

  database.runSync(
    `
    DELETE FROM materias
    WHERE concurso_id IN (
      SELECT id FROM concursos
      WHERE id = ?
      AND user_id = ?
    )
    `,
    [id, userId]
  );

  database.runSync(
    `
    DELETE FROM concursos
    WHERE id = ? AND user_id = ?
    `,
    [id, userId]
  );
}