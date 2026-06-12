import * as SQLite from "expo-sqlite";

export const database = SQLite.openDatabaseSync("educontrol.db");

function hasColumn(table: string, column: string) {
  const columns = database.getAllSync<{ name: string }>(
    `PRAGMA table_info(${table})`
  );

  return columns.some((item) => item.name === column);
}

export function initializeDatabase() {
  database.execSync(`
    CREATE TABLE IF NOT EXISTS concursos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      name TEXT NOT NULL,
      description TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS materias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      concurso_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (concurso_id) REFERENCES concursos (id)
    );

    CREATE TABLE IF NOT EXISTS tarefas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      materia_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      due_date TEXT,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      completed_at TEXT,
      FOREIGN KEY (materia_id) REFERENCES materias (id)
    );

    CREATE TABLE IF NOT EXISTS revisoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tarefa_id INTEGER NOT NULL,
      review_date TEXT NOT NULL,
      status TEXT NOT NULL,
      cycle TEXT,
      days_after INTEGER,
      created_at TEXT NOT NULL,
      FOREIGN KEY (tarefa_id) REFERENCES tarefas (id)
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS session (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users (id)
    );
  `);

  if (!hasColumn("concursos", "user_id")) {
    database.execSync(`ALTER TABLE concursos ADD COLUMN user_id INTEGER;`);
  }

  if (!hasColumn("revisoes", "cycle")) {
    database.execSync(`ALTER TABLE revisoes ADD COLUMN cycle TEXT;`);
  }

  if (!hasColumn("revisoes", "days_after")) {
    database.execSync(`ALTER TABLE revisoes ADD COLUMN days_after INTEGER;`);
  }

  if (!hasColumn("users", "role")) {
    database.execSync(
      `ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user';`
    );
  }

  database.runSync(`
    DELETE FROM revisoes
    WHERE cycle IS NULL OR days_after IS NULL
  `);

  const adminExists = database.getFirstSync<{ id: number }>(
    `
    SELECT id FROM users
    WHERE email = ?
    `,
    ["admin@educontrol.com"]
  );

  if (!adminExists) {
    database.runSync(
      `
      INSERT INTO users (name, email, password, role, created_at)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        "Administrador",
        "admin@educontrol.com",
        "admin123",
        "admin",
        new Date().toISOString(),
      ]
    );
  }
}