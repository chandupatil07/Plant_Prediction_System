const mongoose = require('mongoose')

const MarketPriceSchema = new mongoose.Schema({
  crop: { type: mongoose.Schema.Types.ObjectId, ref: 'CropBaseline' },
  city: String,
  pricePerQuintal: Number,
  date: { type: Date, default: Date.now }
})

module.exports = mongoose.model('MarketPrice', MarketPriceSchema)
