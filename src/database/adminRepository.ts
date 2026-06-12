import { database } from "./database";

export type AdminResumo = {
  total_usuarios: number;
  total_concursos: number;
  total_materias: number;
  total_tarefas: number;
  tarefas_concluidas: number;
  tarefas_pendentes: number;
  total_revisoes: number;
  revisoes_pendentes: number;
};

export type AdminUser = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

function deleteUserData(userId: number) {
  database.runSync(
    `
    DELETE FROM revisoes
    WHERE tarefa_id IN (
      SELECT tarefas.id
      FROM tarefas
      INNER JOIN materias ON materias.id = tarefas.materia_id
      INNER JOIN concursos ON concursos.id = materias.concurso_id
      WHERE concursos.user_id = ?
    )
    `,
    [userId]
  );

  database.runSync(
    `
    DELETE FROM tarefas
    WHERE materia_id IN (
      SELECT materias.id
      FROM materias
      INNER JOIN concursos ON concursos.id = materias.concurso_id
      WHERE concursos.user_id = ?
    )
    `,
    [userId]
  );

  database.runSync(
    `
    DELETE FROM materias
    WHERE concurso_id IN (
      SELECT id FROM concursos
      WHERE user_id = ?
    )
    `,
    [userId]
  );

  database.runSync(
    `
    DELETE FROM concursos
    WHERE user_id = ?
    `,
    [userId]
  );
}

export function getAdminResumo() {
  const resumo = database.getFirstSync<AdminResumo>(
    `
    SELECT
      (SELECT COUNT(*) FROM users WHERE role = 'user') as total_usuarios,
      (SELECT COUNT(*) FROM concursos) as total_concursos,
      (SELECT COUNT(*) FROM materias) as total_materias,
      (SELECT COUNT(*) FROM tarefas) as total_tarefas,
      (SELECT COUNT(*) FROM tarefas WHERE status = 'concluida') as tarefas_concluidas,
      (SELECT COUNT(*) FROM tarefas WHERE status = 'pendente') as tarefas_pendentes,
      (SELECT COUNT(*) FROM revisoes) as total_revisoes,
      (SELECT COUNT(*) FROM revisoes WHERE status = 'pendente') as revisoes_pendentes
    `
  );

  return {
    total_usuarios: resumo?.total_usuarios ?? 0,
    total_concursos: resumo?.total_concursos ?? 0,
    total_materias: resumo?.total_materias ?? 0,
    total_tarefas: resumo?.total_tarefas ?? 0,
    tarefas_concluidas: resumo?.tarefas_concluidas ?? 0,
    tarefas_pendentes: resumo?.tarefas_pendentes ?? 0,
    total_revisoes: resumo?.total_revisoes ?? 0,
    revisoes_pendentes: resumo?.revisoes_pendentes ?? 0,
  };
}

export function getAdminUsers() {
  const users = database.getAllSync<AdminUser>(
    `
    SELECT id, name, email, created_at
    FROM users
    WHERE role = 'user'
    ORDER BY created_at DESC
    `
  );

  return users;
}

export function deleteUserByAdmin(userId: number) {
  const user = database.getFirstSync<{ id: number; role: string }>(
    `
    SELECT id, role
    FROM users
    WHERE id = ?
    `,
    [userId]
  );

  if (!user || user.role === "admin") {
    throw new Error("Não é possível excluir este usuário.");
  }

  deleteUserData(userId);

  database.runSync(
    `
    DELETE FROM session
    WHERE user_id = ?
    `,
    [userId]
  );

  database.runSync(
    `
    DELETE FROM users
    WHERE id = ? AND role = 'user'
    `,
    [userId]
  );
}