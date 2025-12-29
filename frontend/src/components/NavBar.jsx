import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NavBar() {
  const loc = useLocation()
  const linkClass = (path)=> `px-3 py-2 rounded-md font-medium ${loc.pathname===path ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'}`
  return (
    <nav className="bg-white shadow sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div initial={{x:-20,opacity:0}} animate={{x:0,opacity:1}} className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">PP</div>
          <div>
            <div className="font-semibold text-lg text-dark">Plant Prediction</div>
            <div className="text-xs text-slate-400">Smart Crop & Health Advisor</div>
          </div>
        </motion.div>

        <div className="flex items-center gap-2">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/upload" className={linkClass('/upload')}>Detect</Link>
          <Link to="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
          <Link to="/crop-recommend" className={linkClass('/crop-recommend')}>Recommend</Link>
        <Link to="/market-prices" className={linkClass('/market-prices')}>Market Prices</Link>

        </div>
      </div>
    </nav>
  )
}
