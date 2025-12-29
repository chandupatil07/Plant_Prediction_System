const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: { type: String, unique: true, sparse: true },
  password: String,
  role: { type: String, enum: ['farmer','admin'], default: 'farmer' }
}, { timestamps: true })

module.exports = mongoose.model('User', UserSchema)
