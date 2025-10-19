const mongoose = require('mongoose');

const taskSchema = mongoose.Schema(
    {
        // 1. Referência ao Usuário (Propriedade)
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User', // Faz referência ao modelo 'User'
        },
        // 2. Título ou Conteúdo da Tarefa
        text: {
            type: String,
            required: [true, 'O campo de texto é obrigatório.'],
            trim: true,
        },
        // 3. Status da Tarefa (se necessário, para check/uncheck)
        completed: {
            type: Boolean,
            default: false,
        },
        // 4. Prioridade ou Data de Vencimento (Opcional)
        // Você pode adicionar mais campos conforme o Grello evolui
        dueDate: {
            type: Date,
            required: false,
        }
    },
    {
        // Adiciona automaticamente campos 'createdAt' e 'updatedAt'
        timestamps: true,
    }
);

// Cria o modelo 'Task' baseado no schema
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;