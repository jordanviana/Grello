

const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler'); 
const User = require('../models/user');


const protect = asyncHandler(async (req, res, next) => {
    let token;
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];


            const decoded = jwt.verify(token, process.env.JWT_SECRET);


            req.user = await User.findById(decoded.id).select('-password');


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