import React from 'react'
import { motion } from 'framer-motion'

export default function IrrigationCard({ nextWatering, litersNeeded, recommendation }) {
  return (
    <motion.div 
      className="p-4 bg-white rounded-lg border shadow-sm hover:shadow-md transition"
      whileHover={{ scale: 1.025 }}
    >
      <div className="text-lg font-semibold text-dark">Irrigation Advice</div>
      <div className="mt-2 text-slate-600 text-sm">
        <div><span className="font-medium">Next watering:</span> {nextWatering || '—'}</div>
        <div><span className="font-medium">Water needed:</span> {litersNeeded ? `${litersNeeded} L` : '—'}</div>
        {recommendation && <div className="mt-2">{recommendation}</div>}
      </div>
    </motion.div>
  )
}
