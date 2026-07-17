const mongoose = require('mongoose');

const phoneNumberSchema = mongoose.Schema(
    {
        label: {
            type: String,
            enum: ['celular', 'residencial', 'comercial', 'outro'],
            default: 'celular',
        },
        number: {
            type: String,
            required: [true, 'O número de telefone é obrigatório.'],
            trim: true,
        },
    },
    { _id: true }
);

const contactSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        name: {
            type: String,
            required: [true, 'O nome do contato é obrigatório.'],
            trim: true,
        },
        email: {
            type: String,
            trim: true,
            lowercase: true,
        },
        phoneNumbers: {
            type: [phoneNumberSchema],
            validate: {
                validator: (numbers) => Array.isArray(numbers) && numbers.length > 0,
                message: 'Informe ao menos um número de telefone.',
            },
        },
        notes: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Contact = mongoose.model('Contact', contactSchema);

module.exports = Contact;
