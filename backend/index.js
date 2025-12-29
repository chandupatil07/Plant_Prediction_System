require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const path = require('path')

const authRouter = require('./routes/auth')
const cropRouter = require('./routes/crop')
const predictRouter = require('./routes/predict')
const marketRouter = require('./routes/market')

const app = express()
app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Mongo connected'))
  .catch(err => console.error('Mongo connection error', err))

app.use('/api/auth', authRouter)
app.use('/api/crops', cropRouter)
app.use('/api/predict', predictRouter)
app.use('/api/market', marketRouter)

app.get('/', (req,res) => res.send({ message: 'Plant Prediction Backend running' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, ()=> console.log('Server running on', PORT))
