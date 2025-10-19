
const asyncHandler = require('express-async-handler');
const Task = require('../models/task');
const User = require('../models/user');


const getTasks = asyncHandler(async (req, res) => {

    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json(tasks);
});


const createTask = asyncHandler(async (req, res) => {
    const { text, dueDate } = req.body;
    
    if (!text) {
        res.status(400);
        throw new Error('Por favor, adicione um campo de texto.');
    }

    const task = await Task.create({
        text,
        user: req.user.id,
        dueDate: dueDate || null 
    });

    res.status(201).json(task);
});

const updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Tarefa não encontrada.');
    }


    if (task.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('Usuário não autorizado para atualizar esta tarefa.');
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedTask);
});


const deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        res.status(404);
        throw new Error('Tarefa não encontrada.');
    }
    
 
    if (task.user.toString() !== req.user.id) {
        res.status(401); 
        throw new Error('Usuário não autorizado para deletar esta tarefa.');
    }

    await Task.deleteOne({ _id: req.params.id });

    res.status(200).json({ id: req.params.id, message: 'Tarefa removida com sucesso.' });
});

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};