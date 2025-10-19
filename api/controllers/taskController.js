// grello/api/controllers/taskController.js

const asyncHandler = require('express-async-handler');
const Task = require('../models/task');
const User = require('../models/user'); // Necessário para verificações futuras

// ==========================================================
// @desc    Obter todas as tarefas do usuário logado
// @route   GET /api/tasks
// @access  Private
// ==========================================================
const getTasks = asyncHandler(async (req, res) => {
    // req.user foi injetado pelo authMiddleware.js
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json(tasks);
});

// ==========================================================
// @desc    Criar uma nova tarefa
// @route   POST /api/tasks
// @access  Private
// ==========================================================
const createTask = asyncHandler(async (req, res) => {
    const { text, dueDate } = req.body; // <-- OBTENHA O dueDate AQUI
    
    if (!text) {
        res.status(400);
        throw new Error('Por favor, adicione um campo de texto.');
    }

    const task = await Task.create({
        text,
        user: req.user.id, // ID do usuário do token
        dueDate: dueDate || null // <-- SALVE O dueDate
    });

    res.status(201).json(task);
});

// ==========================================================
// @desc    Atualizar uma tarefa
// @route   PUT /api/tasks/:id
// @access  Private
// ==========================================================
const updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Tarefa não encontrada.');
    }

    // 1. Verificação de Propriedade: Garante que a tarefa pertence ao usuário
    if (task.user.toString() !== req.user.id) {
        res.status(401); // Não autorizado
        throw new Error('Usuário não autorizado para atualizar esta tarefa.');
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true, // Retorna o documento atualizado
    });

    res.status(200).json(updatedTask);
});


// ==========================================================
// @desc    Deletar uma tarefa
// @route   DELETE /api/tasks/:id
// @access  Private
// ==========================================================
const deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Tarefa não encontrada.');
    }
    
    // 1. Verificação de Propriedade: Garante que a tarefa pertence ao usuário
    if (task.user.toString() !== req.user.id) {
        res.status(401); // Não autorizado
        throw new Error('Usuário não autorizado para deletar esta tarefa.');
    }

    await Task.deleteOne({ _id: req.params.id });

    res.status(200).json({ id: req.params.id, message: 'Tarefa removida com sucesso.' });
});

// Exportando as funções no formato module.exports
module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};