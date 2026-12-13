
const pool = require("../database/connection");

// Busca todas as tarefas, permitindo filtrar por conclusão e título
async function getTasks({ concluida, titulo } = {}) {
  let query = "SELECT id, titulo, concluida FROM public.tasks";
  const conditions = [];
  const values = [];

  if (concluida !== undefined) {
    values.push(concluida === "true");
    conditions.push(`concluida = $${values.length}`);
  }

  if (titulo) {
    values.push(`%${titulo}%`);
    conditions.push(`titulo ILIKE $${values.length}`);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  query += " ORDER BY created_at DESC";

  const result = await pool.query(query, values);
  return result.rows;
}

// Busca uma tarefa específica pelo ID
async function getTaskById(id) {
  const result = await pool.query(
    "SELECT id, titulo, concluida FROM public.tasks WHERE id = $1",
    [id]
  );

  return result.rows[0];
}

// Cria uma nova tarefa
async function createTask(titulo) {
  const result = await pool.query(
    "INSERT INTO public.tasks (titulo) VALUES ($1) RETURNING id, titulo, concluida",
    [titulo]
  );

  return result.rows[0];
}

// Remove uma tarefa pelo ID
async function deleteTask(id) {
  const result = await pool.query(
    "DELETE FROM public.tasks WHERE id = $1 RETURNING id",
    [id]
  );

  return result.rowCount > 0;
}

// Atualiza uma tarefa existente
async function updateTask(id, { titulo, concluida }) {
  const fields = [];
  const values = [];

  if (titulo !== undefined) {
    values.push(titulo);
    fields.push(`titulo = $${values.length}`);
  }

  if (concluida !== undefined) {
    values.push(concluida);
    fields.push(`concluida = $${values.length}`);
  }

  if (fields.length === 0) {
    return getTaskById(id);
  }

  values.push(id);

  const result = await pool.query(
    `UPDATE public.tasks SET ${fields.join(", ")} WHERE id = $${values.length} RETURNING id, titulo, concluida`,
    values
  );

  return result.rows[0];
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  deleteTask,
  updateTask,
};
