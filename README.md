# 🛒 Loja da Manu – Carrinho de Compras com useState

Oi! Eu sou a Manu e esse é o meu Entregável 3 de Desenvolvimento de Interfaces Dinâmicas e Reativas.

Fiz uma lojinha em React (com Vite e Tailwind) onde dá pra adicionar produtos no carrinho, remover, ver o total e finalizar o pedido. Foi o projeto em que eu finalmente entendi como o `useState` funciona na prática.

## ▶️ Como rodar
npm install
npm run dev

## 🧩 O que tem no projeto

**Parte 1 – Contador**
Comecei com um contador simples pra entender o `useState`. Tem botão de aumentar, diminuir e zerar. Coloquei um `console.log` dentro do componente e, abrindo o console do navegador (F12), dá pra ver o React renderizando de novo a cada clique. Foi aí que a ficha caiu.

**Parte 2 – Carrinho**
Criei a lista de produtos (camiseta, boné, tênis e mochila) e o carrinho.
- Pra **adicionar**, usei o spread operator: `[...carrinho, novoItem]`
- Se o produto já está no carrinho, a **quantidade aumenta** em vez de repetir o item
- Pra **remover**, usei o `filter`, que também cria uma lista nova
- O **total** é calculado com `reduce`
- Quando clico em "Adicionar ao carrinho", o botão fica **verde com "✓ Adicionado!"** por 1 segundo, pra pessoa saber que deu certo

**Parte 3 – Checkout**
Fiz um formulário pra finalizar a compra. Se tentar enviar com o nome vazio, o campo fica com **borda vermelha** e aparece uma mensagem pedindo pra preencher. Com o nome certinho, aparece a confirmação do pedido com o valor total.

## 💭 Parte 4 – Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O que eu entendi é que o React só atualiza a tela quando percebe que o estado mudou. E ele não confere item por item: ele olha se o array é **o mesmo** ou **um novo**.

Se eu faço `carrinho.push(item)`, eu mexo no array que já existe. Pro React ainda é o mesmo array, então ele acha que nada mudou e a tela pode não atualizar. O item até entra, mas não aparece. É o tipo de bug que deixa a gente maluca procurando o erro 😅

Com o spread, `[...carrinho, item]`, eu crio um **array novo** com tudo que já tinha mais o item novo. Como é outro array, o React percebe na hora e atualiza a tela. E o original fica intacto, que é a tal da **imutabilidade**.

Usei a mesma ideia pra aumentar a quantidade: `{ ...item, quantidade: item.quantidade + 1 }` cria um objeto novo em vez de alterar o antigo.

Resumindo do meu jeito: **no React a gente não altera o estado, a gente troca por uma versão nova**, sempre usando a função atualizadora (`setCarrinho`). E o spread operator é o jeito mais prático de fazer essa cópia.

---
Feito com 💜 pela Manu