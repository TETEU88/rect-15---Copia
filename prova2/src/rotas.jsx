import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Multiplicar from './pages/multiplicar.jsx'

function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/multiplicar" element={<Multiplicar />} />
    </Routes>
  )
}

export default Rotas
