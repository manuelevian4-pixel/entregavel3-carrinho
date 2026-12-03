import { useState } from 'react'
import Contador from './Components/Contador'
import ListaProdutos from './Components/ListaProdutos'
import Carrinho from './Components/Carrinho'
import Checkout from './Components/Checkout'

export default function App() {
  const [carrinho, setCarrinho] = useState([])

  function adicionar(produto) {
    const existe = carrinho.find((item) => item.id === produto.id)

    if (existe) {
      // Já está no carrinho: cria uma lista nova aumentando a quantidade
      setCarrinho(
        carrinho.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        )
      )
    } else {
      // Não está: cria uma lista nova com tudo que já tinha + o produto novo
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }])
    }
  }

  function remover(id) {
    // Cria uma lista nova sem o item removido
    setCarrinho(carrinho.filter((item) => item.id !== id))
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        <h1 className="text-3xl font-bold text-gray-900">Loja da Manu 🛒</h1>
        <Contador />
        <ListaProdutos onAdicionar={adicionar} />
        <Carrinho itens={carrinho} onRemover={remover} />
        <Checkout total={total} />
      </div>
    </main>
  )
}