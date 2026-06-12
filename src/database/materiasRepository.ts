import { database } from "./database";

export type Materia = {
  id: number;
  concurso_id: number;
  name: string;
  description: string | null;
  created_at: string;
};

export function createMateria(concursoId: number, name: string, description?: string) {
  const createdAt = new Date().toISOString();

  const result = database.runSync(
    `
    INSERT INTO materias (concurso_id, name, description, created_at)
    VALUES (?, ?, ?, ?)
    `,
    [concursoId, name, description ?? null, createdAt]
  );

  return result.lastInsertRowId;
}

export function getMateriasByConcurso(concursoId: number) {
  const materias = database.getAllSync<Materia>(
    `
    SELECT * FROM materias
    WHERE concurso_id = ?
    ORDER BY created_at DESC
    `,
    [concursoId]
  );

  return materias;
}

export function updateMateria(id: number, name: string) {
  database.runSync(
    `
    UPDATE materias
    SET name = ?
    WHERE id = ?
    `,
    [name, id]
  );
}

export function deleteMateria(id: number) {
  database.runSync(
    `
    DELETE FROM revisoes
    WHERE tarefa_id IN (
      SELECT id FROM tarefas
      WHERE materia_id = ?
    )
    `,
    [id]
  );

  database.runSync(
    `
    DELETE FROM tarefas
    WHERE materia_id = ?
    `,
    [id]
  );

  database.runSync(
    `
    DELETE FROM materias
    WHERE id = ?
    `,
    [id]
  );
}