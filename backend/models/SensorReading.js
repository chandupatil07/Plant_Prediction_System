import mongoose from 'mongoose';
const SensorReadingSchema = new mongoose.Schema({
  fieldId: { type: mongoose.Schema.Types.ObjectId, ref: 'FarmProfile' },
  timestamp: { type: Date, default: Date.now },
  soilMoisture: Number,
  temperature: Number,
  humidity: Number,
  lastIrrigationMinutesAgo: Number
});
export default mongoose.model('SensorReading', SensorReadingSchema);
