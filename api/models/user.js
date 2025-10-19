const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'O nome de usuário é obrigatório'],
    unique: true
  },
  email: {
    type: String,
    required: [true, 'O email é obrigatório'],
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'A senha é obrigatória'],
    select: false // Não retorna a senha em consultas padrão
  },
}, { timestamps: true });

// Middleware para hash da senha antes de salvar
UserSchema.pre('save', async function(next) {
  // Executa o hash apenas se a senha foi modificada (ou é nova)
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Método para comparar a senha do login com a senha criptografada
UserSchema.methods.matchPassword = async function(enteredPassword) {
    // É necessário usar select: true no Controller para acessar this.password
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);