const mongoose = require('mongoose')

const CropBaselineSchema = new mongoose.Schema({
  slug: { type: String, unique: true },
  name: String,
  typicalYieldKgPerHa: Number,
  preferredPHMin: Number,
  preferredPHMax: Number,
  moistureMin: Number,
  moistureMax: Number,
  rainySeasonSuitability: String,
  growthStages: [String],
  pesticideGuidelines: [String],
  seedCostPerHa: Number,
  fertilizerCostPerHa: Number,
  avgLaborCostPerHa: Number
})

module.exports = mongoose.model('CropBaseline', CropBaselineSchema)
