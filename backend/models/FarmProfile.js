import mongoose from 'mongoose';
const FarmProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  location: { type: { type: String, default: 'Point' }, coordinates: [Number] },
  areaHectares: Number,
  soil: {
    ph: Number, nitrogen: Number, phosphorus: Number, potassium: Number, organicMatter: Number
  },
  createdAt: { type: Date, default: Date.now }
});
FarmProfileSchema.index({ location: '2dsphere' });
export default mongoose.model('FarmProfile', FarmProfileSchema);
