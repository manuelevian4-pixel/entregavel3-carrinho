import { useState } from 'react'

const produtos = [
  { id: 1, nome: 'Camiseta', preco: 59.9, emoji: '👕' },
  { id: 2, nome: 'Boné', preco: 39.9, emoji: '🧢' },
  { id: 3, nome: 'Tênis', preco: 199.9, emoji: '👟' },
  { id: 4, nome: 'Mochila', preco: 129.9, emoji: '🎒' },
]

export default function ListaProdutos({ onAdicionar }) {
  // Guarda qual produto acabou de ser adicionado (pro feedback visual)
  const [adicionadoId, setAdicionadoId] = useState(null)

  function handleAdicionar(produto) {
    onAdicionar(produto)
    setAdicionadoId(produto.id)
    setTimeout(() => setAdicionadoId(null), 1000) // volta ao normal depois de 1 segundo
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {produtos.map((produto) => (
        <div key={produto.id} className="rounded-xl bg-white p-5 shadow-md flex flex-col gap-2">
          <span className="text-4xl">{produto.emoji}</span>
          <h3 className="text-lg font-bold">{produto.nome}</h3>
          <p className="text-gray-600">
            {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
          <button
            onClick={() => handleAdicionar(produto)}
            className={
              adicionadoId === produto.id
                ? 'rounded-lg bg-green-500 px-4 py-2 font-semibold text-white'
                : 'rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700'
            }
          >
            {adicionadoId === produto.id ? '✓ Adicionado!' : 'Adicionar ao carrinho'}
          </button>
        </div>
      ))}
    </div>
  )
}