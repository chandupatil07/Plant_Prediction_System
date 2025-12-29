import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { motion } from 'framer-motion'

export default function MarketPrices() {
  const { api } = useApp()
  const [prices, setPrices] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/market')
        setPrices(res.data)
      } catch (e) {
        console.error(e)
      }
    }
    load()
  }, [api])

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-dark">Market Prices & Demand</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prices.map((p) => (
          <motion.div key={p._id} whileHover={{ scale: 1.02 }} className="p-4 bg-white rounded-lg border shadow-sm">
            <div className="text-lg font-semibold">{p.crop.name}</div>
            <div className="mt-1 text-slate-600 text-sm">City: {p.city}</div>
            <div className="mt-1 text-slate-600 text-sm">Price: ₹{p.pricePerQuintal || p.pricePerUnit}</div>
            <div className="mt-2 text-slate-500 text-xs">Date: {new Date(p.date).toLocaleDateString()}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
