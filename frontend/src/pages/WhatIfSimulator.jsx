import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'

export default function WhatIfSimulator() {
  const { api } = useApp()
  const [soilPH, setSoilPH] = useState('')
  const [moisture, setMoisture] = useState('')
  const [rainfall, setRainfall] = useState('')
  const [recommendations, setRecommendations] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSimulate = async (e) => {
    e.preventDefault()
    // basic validation
    if (!soilPH && !moisture && !rainfall) {
      toast.error('Please enter at least one parameter')
      return
    }
    setLoading(true)
    try {
      const res = await api.post('/crops/recommend', {
        soilPH: soilPH ? parseFloat(soilPH) : undefined,
        moisture: moisture ? parseInt(moisture) : undefined,
        rainfall: rainfall ? parseFloat(rainfall) : undefined
      })
      setRecommendations(res.data)   // expect an array of top crops
      toast.success('Recommendations generated')
    } catch (err) {
      console.error(err)
      toast.error('Simulation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow fade-in">
      <h2 className="text-2xl font-bold mb-4 text-dark">What-If Simulator</h2>
      <form onSubmit={handleSimulate} className="space-y-4">
        <input value={soilPH} onChange={e=>setSoilPH(e.target.value)} placeholder="Soil pH (e.g. 6.5)" className="w-full border px-3 py-2 rounded-md" />
        <input value={moisture} onChange={e=>setMoisture(e.target.value)} placeholder="Soil moisture (%)" className="w-full border px-3 py-2 rounded-md" />
        <input value={rainfall} onChange={e=>setRainfall(e.target.value)} placeholder="Expected rainfall (mm)" className="w-full border px-3 py-2 rounded-md" />
        <button disabled={loading} className="w-full bg-primary text-white py-2 rounded-md hover:opacity-90 transition">
          {loading ? 'Simulating...' : 'Get Recommendations'}
        </button>
      </form>

      {recommendations && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
          <h3 className="text-xl font-semibold text-dark mb-2">Top Crop Suggestions</h3>
          <ul className="space-y-2">
            {recommendations.map((crop, idx) => (
              <li key={idx} className="p-3 border rounded-md hover:bg-slate-50 transition">
                <div className="font-semibold">{crop.name}</div>
                <div className="text-sm text-slate-500">Yield: {crop.typicalYieldKgPerHa} kg/ha</div>
                {/* add more crop details if available */}
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  )
}
