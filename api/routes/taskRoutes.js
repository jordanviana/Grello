const express = require('express');
const router = express.Router();
const { 
    getTasks, 
    createTask, 
    updateTask, 
    deleteTask 
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware'); // Importa o middleware de proteção

// Rota de listagem (GET) e criação (POST)
// Ambas exigem que o usuário esteja logado (middleware 'protect')
router.route('/')
    .get(protect, getTasks) 
    .post(protect, createTask); 

// Rota de atualização (PUT) e exclusão (DELETE) por ID
// Ambas exigem que o usuário esteja logado e verificam a propriedade da tarefa
router.route('/:id')
    .put(protect, updateTask) 
    .delete(protect, deleteTask); 

module.exports = router;