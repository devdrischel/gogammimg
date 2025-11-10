document.addEventListener('DOMContentLoaded', () => {
  const listaProdutosEl = document.querySelector('.lista-produtos');
  const listaCarrinhoEl = document.getElementById('lista-carrinho');
  const totalTextoEl = document.getElementById('total');
  const limparCarrinhoBtn = document.getElementById('limpar-carrinho');
  let carrinho = [];

  function parsePreco(texto) {
    if (!texto) return 0;
    let cleaned = texto.replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.');
    const valor = parseFloat(cleaned);
    return Number.isFinite(valor) ? valor : 0;
  }

  function atualizarCarrinho() {
    listaCarrinhoEl.innerHTML = '';
    let total = 0;

    carrinho.forEach((item, index) => {
      total += item.preco * item.quantidade;
      const li = document.createElement('li');
      li.innerHTML = `
        ${item.nome} - ${item.quantidade}x R$ ${(item.preco).toFixed(2).replace('.', ',')}
        <button class="remover" data-index="${index}" type="button">❌</button>
      `;
      listaCarrinhoEl.appendChild(li);
    });

    totalTextoEl.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
  }

  function adicionarAoCarrinho(nome, preco) {
    const existente = carrinho.find(i => i.nome === nome);
    if (existente) {
      existente.quantidade++;
    } else {
      carrinho.push({ nome, preco, quantidade: 1 });
    }
    atualizarCarrinho();
  }

  function removerPorIndex(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
  }

  limparCarrinhoBtn.addEventListener('click', () => {
    carrinho = [];
    atualizarCarrinho();
  });

  listaProdutosEl.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    const produtoEl = btn.closest('.produto');
    if (!produtoEl) return;
    const nome = produtoEl.querySelector('h3').textContent.trim();
    const precoTexto = produtoEl.querySelector('.preco').textContent.trim();
    const preco = parsePreco(precoTexto);
    adicionarAoCarrinho(nome, preco);
  });

  listaCarrinhoEl.addEventListener('click', (e) => {
    const botao = e.target.closest('.remover');
    if (!botao) return;
    const idx = Number(botao.getAttribute('data-index'));
    if (!Number.isNaN(idx)) {
      removerPorIndex(idx);
    }
  });
});
