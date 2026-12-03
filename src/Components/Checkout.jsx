import { useState } from 'react'

export default function Checkout({ total }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState(false)

  function handleSubmit(e) {
    e.preventDefault() // impede a página de recarregar

    // Validação: se o nome estiver vazio, mostra erro
    if (nome.trim() === '') {
      setErro('Por favor, preencha o seu nome.')
      setSucesso(false)
      return
    }

    setErro('')
    setSucesso(true)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-md flex flex-col gap-4">
      <h2 className="text-xl font-bold">Finalizar compra</h2>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Nome</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className={
            erro
              ? 'rounded-lg border-2 border-red-500 px-3 py-2 outline-none'
              : 'rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500'
          }
        />
        {erro && <span className="text-sm text-red-600">{erro}</span>}
      </div>

      <button
        type="submit"
        className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
      >
        Finalizar pedido
      </button>

      {sucesso && (
        <p className="rounded-lg bg-green-100 p-3 text-green-800">
          Pedido confirmado, {nome}! Total:{' '}
          {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
      )}
    </form>
  )
}