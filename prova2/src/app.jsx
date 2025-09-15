import React from 'react'
import { Link } from 'react-router-dom'
import Rotas from './rotas.jsx'

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Início</Link>
        <br />
        <Link to="/multiplicar">Multiplicar</Link>
      </nav>

      <Rotas />
    </div>
  )
}

export default App
