const express = require('express')
const MarketPrice = require('../models/MarketPrice')
const router = express.Router()

router.get('/', async (req,res)=>{
  try {
    const prices = await MarketPrice.find().populate('crop').sort({ date: -1 }).limit(50)
    res.json(prices)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports = router
