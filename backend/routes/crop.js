const express = require('express')
const Crop = require('../models/CropBaseline')
const router = express.Router()

// List crops
router.get('/', async (req,res)=>{
  try {
    const crops = await Crop.find().lean()
    res.json(crops)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Seed route (protected in prod)
router.post('/add', async (req,res)=>{
  try {
    const crop = await Crop.create(req.body)
    res.json(crop)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports = router
