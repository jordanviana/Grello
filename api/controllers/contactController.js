const asyncHandler = require('express-async-handler');
const Contact = require('../models/contact');

const getContacts = asyncHandler(async (req, res) => {
    const { search } = req.query;
    const filter = { user: req.user.id };

    if (search && search.trim()) {
        const term = search.trim();
        filter.$or = [
            { name: { $regex: term, $options: 'i' } },
            { email: { $regex: term, $options: 'i' } },
            { 'phoneNumbers.number': { $regex: term, $options: 'i' } },
        ];
    }

    const contacts = await Contact.find(filter).sort({ name: 1 });
    res.status(200).json(contacts);
});

const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error('Contato não encontrado.');
    }

    if (contact.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('Usuário não autorizado para acessar este contato.');
    }

    res.status(200).json(contact);
});

const createContact = asyncHandler(async (req, res) => {
    const { name, email, phoneNumbers, notes } = req.body;

    if (!name || !name.trim()) {
        res.status(400);
        throw new Error('Por favor, informe o nome do contato.');
    }

    if (!Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
        res.status(400);
        throw new Error('Informe ao menos um número de telefone.');
    }

    const sanitizedNumbers = phoneNumbers
        .filter((item) => item.number && item.number.trim())
        .map((item) => ({
            label: item.label || 'celular',
            number: item.number.trim(),
        }));

    if (sanitizedNumbers.length === 0) {
        res.status(400);
        throw new Error('Informe ao menos um número de telefone válido.');
    }

    const contact = await Contact.create({
        user: req.user.id,
        name: name.trim(),
        email: email?.trim() || undefined,
        phoneNumbers: sanitizedNumbers,
        notes: notes?.trim() || undefined,
    });

    res.status(201).json(contact);
});

const updateContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error('Contato não encontrado.');
    }

    if (contact.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('Usuário não autorizado para atualizar este contato.');
    }

    const { name, email, phoneNumbers, notes } = req.body;

    if (name !== undefined && !name.trim()) {
        res.status(400);
        throw new Error('O nome do contato não pode ficar vazio.');
    }

    if (phoneNumbers !== undefined) {
        if (!Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
            res.status(400);
            throw new Error('Informe ao menos um número de telefone.');
        }

        const sanitizedNumbers = phoneNumbers
            .filter((item) => item.number && item.number.trim())
            .map((item) => ({
                label: item.label || 'celular',
                number: item.number.trim(),
            }));

        if (sanitizedNumbers.length === 0) {
            res.status(400);
            throw new Error('Informe ao menos um número de telefone válido.');
        }

        contact.phoneNumbers = sanitizedNumbers;
    }

    if (name !== undefined) contact.name = name.trim();
    if (email !== undefined) contact.email = email.trim() || undefined;
    if (notes !== undefined) contact.notes = notes.trim() || undefined;

    const updatedContact = await contact.save();
    res.status(200).json(updatedContact);
});

const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error('Contato não encontrado.');
    }

    if (contact.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('Usuário não autorizado para deletar este contato.');
    }

    await Contact.deleteOne({ _id: req.params.id });

    res.status(200).json({ id: req.params.id, message: 'Contato removido com sucesso.' });
});

module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact,
};
