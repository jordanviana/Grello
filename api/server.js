const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');


dotenv.config(); 


const app = express();


const skipOptions = (req, res) => {
    return req.method === 'OPTIONS';
};
app.use(morgan('dev', { skip: skipOptions }));

app.use(cors());
app.use(express.json()); 


const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB conectado com sucesso.'))
  .catch(err => {
    console.error('Erro de conexão com o MongoDB:', err.message);
    process.exit(1); // Encerra a aplicação se o DB não conectar
  });




app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        status: 'API rodando', 
        environment: process.env.NODE_ENV || 'development' 
    });
});


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));


app.use((req, res, next) => {
    const error = new Error(`Não encontrado - ${req.originalUrl}`);
    res.status(404);
    next(error);
});


app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack, 
    });
});



const PORT = process.env.PORT || 5000;


if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}



module.exports = app;