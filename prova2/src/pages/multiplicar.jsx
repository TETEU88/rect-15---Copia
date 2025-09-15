import React, { useState } from 'react'
import '../styles/Multiplicar.scss'

function Multiplicar() {
  const [n1, setN1] = useState('')
  const [n2, setN2] = useState('')
  const [res, setRes] = useState('')

  function calcular() {
    setRes(Number(n1) * Number(n2))
  }

  return (
    <div className="multiplicar">
      <h1>Multiplicar</h1>
      <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} />
      <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} />
      <button onClick={calcular}>Calcular</button>
      <p>Resultado: {res}</p>
    </div>
  )
}

export default Multiplicar
