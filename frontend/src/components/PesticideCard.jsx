import React from 'react'
import { motion } from 'framer-motion'

export default function PesticideCard({ pesticideName, dosage, whenToApply, notes }) {
  return (
    <motion.div 
      className="p-4 bg-white rounded-lg border shadow-sm hover:shadow-md transition"
      whileHover={{ scale: 1.02 }}
    >
      <div className="text-lg font-semibold text-dark">{pesticideName || 'Recommended Treatment'}</div>
      <div className="mt-2 text-slate-600 text-sm">
        {dosage && <div><span className="font-medium">Dosage / Volume:</span> {dosage}</div>}
        {whenToApply && <div className="mt-1"><span className="font-medium">When to apply:</span> {whenToApply}</div>}
        {notes && <div className="mt-2 text-slate-500">{notes}</div>}
      </div>
    </motion.div>
  )
}
