const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Função auxiliar para gerar o JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username, email: user.email }, 
    process.env.JWT_SECRET, 
    {
    expiresIn: '30d', // O token expira em 30 diass
  });
};

// @desc    Registrar novo usuário
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // 1. Verificar se o usuário já existe
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Usuário já registrado com este email.' });
    }

    // 2. Criar novo usuário (o middleware 'pre-save' faz o hash da senha)
    const user = await User.create({ username, email, password });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user),
      });
    } else {
      res.status(400).json({ message: 'Dados de usuário inválidos.' });
    }
  } catch (error) {
    // Lida com erros de validação do Mongoose
    res.status(500).json({ message: error.message });
  }
};

// @desc    Autenticar usuário e obter token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Encontrar o usuário e forçar a inclusão do campo 'password'
    // O select('+password') é necessário, pois definimos select: false no Schema.
    const user = await User.findOne({ email }).select('+password');

    // 2. Verificar se o usuário existe e se a senha está correta
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user),
      });
    } else {
      res.status(401).json({ message: 'Email ou senha inválidos.' });
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Erro no servidor durante o login.' });
  }
};

module.exports = {
  registerUser,
  loginUser,
};