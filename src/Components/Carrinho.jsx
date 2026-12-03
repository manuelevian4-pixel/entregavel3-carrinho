export default function Carrinho({ itens, onRemover }) {
  // Soma preço x quantidade de cada item
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  return (
    <div className="rounded-xl bg-white p-6 shadow-md flex flex-col gap-4">
      <h2 className="text-xl font-bold">Carrinho</h2>

      {itens.length === 0 ? (
        <p className="text-gray-500">Seu carrinho está vazio.</p>
      ) : (
        itens.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b pb-2">
            <span>
              {item.emoji} {item.nome} x{item.quantidade}
            </span>
            <button
              onClick={() => onRemover(item.id)}
              className="rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600"
            >
              Remover
            </button>
          </div>
        ))
      )}

      <p className="text-right text-lg font-bold">
        Total: {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
      </p>
    </div>
  )
}