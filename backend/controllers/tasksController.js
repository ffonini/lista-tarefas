const {
  getTasks: getTasksFromDatabase,
  getTaskById: getTaskByIdFromDatabase,
  createTask: createTaskInDatabase,
  deleteTask: deleteTaskFromDatabase,
  updateTask: updateTaskInDatabase,
} = require("../models/tasksModel");

async function getTasks(req, res) {
  const { concluida, titulo } = req.query;

  const resultado = await getTasksFromDatabase({ concluida, titulo });

  return res.json(resultado);
}

async function getTaskById(req, res) {
  const id = req.params.id;

  const task = await getTaskByIdFromDatabase(id);

  if (!task) {
    return res.status(404).json({
      mensagem: "Tarefa não encontrada",
    });
  }

  return res.status(200).json(task);
}

async function createTask(req, res) {
  const novaTask = await createTaskInDatabase(
    req.body.titulo.trim() //trim() ajusta para o texto padrão
  );

  return res.status(201).json(novaTask);
}

async function deleteTask(req, res) {
  const id = req.params.id;

  const removida = await deleteTaskFromDatabase(id);

  if (!removida) {
    return res.status(404).json({
      mensagem: "Tarefa não encontrada"
    });
  }

  return res.json({
    mensagem: "Tarefa removida com sucesso"
  });
}

async function updateTask(req, res) {
  const id = req.params.id;
  const {titulo, concluida} = req.body;

  const task = await updateTaskInDatabase(id, {
    titulo: titulo !== undefined ? titulo.trim() : undefined,
    concluida,
  });

  if (!task) {
    return res.status(404).json({
      mensagem: "Tarefa não encontrada",
    });
  }

  return res.json(task);
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  deleteTask,
  updateTask,
};
