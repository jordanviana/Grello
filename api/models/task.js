const mongoose = require('mongoose');

const taskSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User', 
        },
        text: {
            type: String,
            required: [true, 'O campo de texto é obrigatório.'],
            trim: true,
        },

        completed: {
            type: Boolean,
            default: false,
        },

        dueDate: {
            type: Date,
            required: false,
        }
    },
    {
        timestamps: true,
    }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;