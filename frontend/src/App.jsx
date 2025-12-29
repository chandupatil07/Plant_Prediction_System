import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Dashboard from './pages/Dashboard'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import CropRecommend from "./pages/CropRecommend";
import MarketPrices from "./pages/MarketPrices";

import { ToastContainer } from 'react-toastify'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/crop-recommend" element={<CropRecommend />} />
          <Route path="/market-prices" element={<MarketPrices />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" />
    </div>
  )
}
