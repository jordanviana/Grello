const express = require('express');
const { registerUser, loginUser } = require('../controllers/authController');

const router = express.Router();

// Rota de Cadastro
router.post('/register', registerUser);

// Rota de Login
router.post('/login', loginUser);

module.exports = router;