// 1. Configurações e Módulos Essenciais
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');

// Carregar variáveis de ambiente do .env
dotenv.config(); 

// 2. Instância do Express
const app = express();


const skipOptions = (req, res) => {
    return req.method === 'OPTIONS';
};
app.use(morgan('dev', { skip: skipOptions }));
// 3. Middlewares
app.use(cors()); // Permite requisições de outras origens (como o Angular em 4200)
app.use(express.json()); // Middleware para parser o corpo das requisições JSON

// 4. Conexão com o Banco de Dados
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB conectado com sucesso.'))
  .catch(err => {
    console.error('Erro de conexão com o MongoDB:', err.message);
    process.exit(1); // Encerra a aplicação se o DB não conectar
  });

// 5. Rotas de API (Health Check e Rotas de Autenticação)

// 5a. Health Check / Status da API (Bom para testes e monitoramento)
app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        status: 'API rodando', 
        environment: process.env.NODE_ENV || 'development' 
    });
});

// 5b. Rotas de Autenticação
app.use('/api/auth', require('./routes/authRoutes'));

app.use('/api/tasks', require('./routes/taskRoutes'));

// 6. Tratamento de Erro (Middleware de not found)
app.use((req, res, next) => {
    const error = new Error(`Não encontrado - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// 7. Tratamento de Erro (Middleware genérico)
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        // Só exibe o stack trace em ambiente de desenvolvimento
        stack: process.env.NODE_ENV === 'production' ? null : err.stack, 
    });
});


// 8. Inicialização do Servidor (Crucial para o Jest)
const PORT = process.env.PORT || 5000;

// O servidor só escuta em uma porta real se NÃO estiver em ambiente de teste.
// Isso evita conflitos de porta quando o Jest importa o arquivo.
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}


// 9. Exportação da Instância do Express
// Exportar 'app' é ABSOLUTAMENTE ESSENCIAL para o Supertest/Jest
module.exports = app;