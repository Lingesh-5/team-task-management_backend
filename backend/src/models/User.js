const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, index: true },
  password: String,
  role: { type: String, enum: ['ADMIN', 'USER'], default: 'USER' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);