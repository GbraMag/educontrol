import { database } from "./database";

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  created_at: string;
};

export function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email.trim());
}

export function isValidPassword(password: string) {
  const hasMinimumLength = password.trim().length >= 6;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);

  return hasMinimumLength && hasLetter && hasNumber;
}

export function getPasswordValidationMessage() {
  return "A senha deve ter pelo menos 6 caracteres, uma letra e um número.";
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function vincularDadosAntigosAoUsuario(userId: number) {
  database.runSync(
    `
    UPDATE concursos
    SET user_id = ?
    WHERE user_id IS NULL
    `,
    [userId]
  );
}

function getLoggedUserId() {
  const session = database.getFirstSync<{ user_id: number }>(
    `
    SELECT user_id FROM session
    WHERE id = 1
    `
  );

  return session?.user_id ?? null;
}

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

export function createUser(name: string, email: string, password: string) {
  const createdAt = new Date().toISOString();
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail)) {
    throw new Error("E-mail inválido.");
  }

  if (!isValidPassword(password)) {
    throw new Error(getPasswordValidationMessage());
  }

  const userExists = database.getFirstSync<User>(
    `
    SELECT * FROM users
    WHERE email = ?
    `,
    [normalizedEmail]
  );

  if (userExists) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  const result = database.runSync(
    `
    INSERT INTO users (name, email, password, role, created_at)
    VALUES (?, ?, ?, ?, ?)
    `,
    [name, normalizedEmail, password, "user", createdAt]
  );

  return result.lastInsertRowId;
}

export function loginUser(email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail)) {
    throw new Error("E-mail inválido.");
  }

  const user = database.getFirstSync<User>(
    `
    SELECT * FROM users
    WHERE email = ? AND password = ?
    `,
    [normalizedEmail, password]
  );

  if (!user) {
    throw new Error("E-mail ou senha inválidos.");
  }

  database.runSync(`DELETE FROM session`);

  database.runSync(
    `
    INSERT INTO session (id, user_id, created_at)
    VALUES (?, ?, ?)
    `,
    [1, user.id, new Date().toISOString()]
  );

  if (user.role === "user") {
    vincularDadosAntigosAoUsuario(user.id);
  }

  return user;
}

export function resetUserPassword(email: string, newPassword: string) {
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail)) {
    throw new Error("E-mail inválido.");
  }

  if (!isValidPassword(newPassword)) {
    throw new Error(getPasswordValidationMessage());
  }

  const user = database.getFirstSync<User>(
    `
    SELECT * FROM users
    WHERE email = ? AND role = 'user'
    `,
    [normalizedEmail]
  );

  if (!user) {
    throw new Error("E-mail não encontrado.");
  }

  database.runSync(
    `
    UPDATE users
    SET password = ?
    WHERE email = ? AND role = 'user'
    `,
    [newPassword, normalizedEmail]
  );
}

export function getLoggedUser() {
  const user = database.getFirstSync<User>(
    `
    SELECT users.*
    FROM users
    INNER JOIN session ON session.user_id = users.id
    WHERE session.id = 1
    `
  );

  return user;
}

export function deleteLoggedUserAccount() {
  const userId = getLoggedUserId();

  if (!userId) {
    throw new Error("Usuário não encontrado.");
  }

  const user = database.getFirstSync<User>(
    `
    SELECT * FROM users
    WHERE id = ?
    `,
    [userId]
  );

  if (!user || user.role === "admin") {
    throw new Error("Não é possível excluir esta conta.");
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

export function logoutUser() {
  database.runSync(`DELETE FROM session`);
}