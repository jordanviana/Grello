

const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler'); // Para lidar com erros assíncronos no Express
const User = require('../models/user');

// Middleware principal para proteger rotas
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // 1. Verifica se o token está presente no header 'Authorization'
    // Exemplo: Authorization: Bearer <TOKEN>
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // 2. Extrai o token (remove 'Bearer ')
            token = req.headers.authorization.split(' ')[1];

            // 3. Verifica e decodifica o token usando o JWT_SECRET
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Encontra o usuário no DB, *excluindo a senha*, e anexa ao objeto 'req'
            // O controller pode então acessar req.user._id ou req.user.username
            req.user = await User.findById(decoded.id).select('-password');

            // 5. Continua para a próxima função (controller)
            next();

        } catch (error) {
            console.error('Erro de Token JWT:', error);
            res.status(401); // 401 Unauthorized
            throw new Error('Não autorizado, token falhou.');
        }
    }

    if (!token) {
        res.status(401); // 401 Unauthorized
        throw new Error('Não autorizado, nenhum token.');
    }
});

module.exports = { protect };