import { useState } from 'react'

export default function Contador() {
  // useState devolve 2 coisas: o valor atual e a função que muda esse valor
  const [contador, setContador] = useState(0)

  // Toda vez que o setContador é chamado, o React desenha o componente de novo
  console.log('O componente renderizou! Valor:', contador)

  return (
    <div className="rounded-xl bg-white p-6 shadow-md flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">Contador</h2>
      <span className="text-5xl font-bold text-blue-600">{contador}</span>
      <div className="flex gap-3">
        <button
          onClick={() => setContador(contador - 1)}
          className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600"
        >
          − Diminuir
        </button>
        <button
          onClick={() => setContador(0)}
          className="rounded-lg bg-gray-200 px-4 py-2 font-semibold hover:bg-gray-300"
        >
          Zerar
        </button>
        <button
          onClick={() => setContador(contador + 1)}
          className="rounded-lg bg-green-500 px-4 py-2 font-semibold text-white hover:bg-green-600"
        >
          + Aumentar
        </button>
      </div>
    </div>
  )
}