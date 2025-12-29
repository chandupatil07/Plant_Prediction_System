require('dotenv').config()
const mongoose = require('mongoose')
const Crop = require('../models/CropBaseline')

async function seed(){
  await mongoose.connect(process.env.MONGO_URI)
  await Crop.deleteMany({})
  const data = [
    { slug:'rice', name:'Rice', typicalYieldKgPerHa:4000, preferredPHMin:5.5, preferredPHMax:7.5, moistureMin:70, moistureMax:90, rainySeasonSuitability:'High' },
    { slug:'groundnut', name:'Groundnut', typicalYieldKgPerHa:1500, preferredPHMin:5.5, preferredPHMax:7.0, moistureMin:40, moistureMax:60 },
    { slug:'wheat', name:'Wheat', typicalYieldKgPerHa:3000, preferredPHMin:6.0, preferredPHMax:7.5, moistureMin:50, moistureMax:70 }
  ]
  await Crop.insertMany(data)
  console.log('Seeded crops')
  process.exit(0)
}
seed().catch(e => { console.error(e); process.exit(1)})
