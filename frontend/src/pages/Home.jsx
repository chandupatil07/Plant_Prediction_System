import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import plantImg from "../assets/plant.jpg";

export default function Home(){
  return (
    <div className="grid gap-8 md:grid-cols-2 items-center">
      <motion.div initial={{x:-20,opacity:0}} animate={{x:0,opacity:1}}>
        <h1 className="text-4xl font-bold text-dark leading-tight">Smart Crop Recommendation & Plant Health</h1>
        <p className="mt-4 text-slate-600 max-w-xl">Use AI to choose the right crop, detect leaf diseases and get irrigation & fertilizer suggestions — all in local languages.</p>

        <div className="mt-6 flex gap-3">
          <Link to="/upload" className="inline-block bg-primary text-white px-5 py-3 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition">Detect Disease</Link>
          <Link to="/dashboard" className="inline-block border border-primary text-primary px-5 py-3 rounded-lg hover:bg-primary hover:text-white transition">View Dashboard</Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card title="Crop Recommendation" desc="Pick crops best for your soil & season." />
          <Card title="Irrigation Advice" desc="Daily water schedule & volumes." />
          <Card title="Market Prices" desc="Nearby markets & price prediction." />
          <Card title="Fertilizer/Pesticide" desc="Exact nutrients & recommended chemicals." />
        </div>
      </motion.div>

      <motion.div initial={{x:20,opacity:0}} animate={{x:0,opacity:1}} className="p-6 rounded-xl bg-gradient-to-br from-slate-50 to-white shadow-lg">
       <img src={plantImg} alt="plant" className="w-full h-auto" />


      </motion.div>
    </div>
  )
}

function Card({title,desc}){
  return (
    <div className="p-4 rounded-lg bg-white border shadow-sm hover:shadow-md transition">
      <div className="text-sm font-semibold text-accent">{title}</div>
      <div className="text-slate-500 text-sm mt-2">{desc}</div>
    </div>
  )
}
