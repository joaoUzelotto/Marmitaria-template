    const produtos = [
      {
        id: "frango",
        nome: "Frango grelhado",
        descricao:
          "Frango grelhado, arroz branco, feijão e legumes.",
        preco: 15,
        imagem: "Fotos das marmitas/frango.webp"
      },
      {
        id: "carne",
        nome: "Carne de panela",
        descricao:
          "Carne ao molho, arroz branco, feijão e farofa.",
        preco: 25,
        imagem: "Fotos das marmitas/carne.webp"
      },
      {
        id: "fit",
        nome: "Frango fit",
        descricao:
          "Frango grelhado, arroz integral e legumes assados.",
        preco: 22,
        imagem: "Fotos das marmitas/fit.webp"
      },
      {
        id: "vegetariana",
        nome: "Vegetariana da casa",
        descricao:
          "Grão-de-bico, arroz integral e legumes assados.",
        preco: 20,
        imagem: "Fotos das marmitas/vegetariana.webp"
      }
    ];

    const carrinho = new Map();

    const listaProdutos = document.getElementById("produtos");
    const listaItens = document.getElementById("itens");
    const contador = document.getElementById("contador");
    const totalElemento = document.getElementById("total");
    const finalizar = document.getElementById("finalizar");
    const observacao = document.getElementById("observacao");
    const janela = document.getElementById("janela");
    const resumoElemento = document.getElementById("resumo");
    const statusElemento = document.getElementById("status");

    function dinheiro(valor) {
      return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
    }

    function calcularTotal() {
      return produtos.reduce((total, produto) => {
        const quantidade = carrinho.get(produto.id) || 0;
        return total + produto.preco * quantidade;
      }, 0);
    }

    function alterarQuantidade(id, variacao) {
      const atual = carrinho.get(id) || 0;
      const novaQuantidade = Math.max(0, atual + variacao);

      if (novaQuantidade === 0) {
        carrinho.delete(id);
      } else {
        carrinho.set(id, novaQuantidade);
      }

      atualizarCarrinho();
    }

    function criarBotaoQuantidade(produto, variacao) {
      const botao = document.createElement("button");

      botao.type = "button";
      botao.textContent = variacao > 0 ? "+" : "−";

      botao.setAttribute(
        "aria-label",
        `${variacao > 0 ? "Aumentar" : "Diminuir"} ${produto.nome}`
      );

      botao.addEventListener("click", () => {
        alterarQuantidade(produto.id, variacao);
      });

      return botao;
    }

    function atualizarCarrinho() {
      listaItens.replaceChildren();
      let quantidadeTotal = 0;

      for (const produto of produtos) {
        const quantidade = carrinho.get(produto.id) || 0;
        if (quantidade === 0) continue;

        quantidadeTotal += quantidade;

        const item = document.createElement("div");
        item.className = "item";

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = "";
        imagem.width = 48;
        imagem.height = 48;

        const detalhes = document.createElement("div");

        const titulo = document.createElement("div");
        titulo.className = "item-titulo";

        const nome = document.createElement("b");
        nome.textContent = produto.nome;

        const preco = document.createElement("span");
        preco.textContent = dinheiro(produto.preco * quantidade);

        titulo.append(nome, preco);

        const controles = document.createElement("div");
        controles.className = "quantidade";

        const numero = document.createElement("span");
        numero.textContent = quantidade;

        controles.append(
          criarBotaoQuantidade(produto, -1),
          numero,
          criarBotaoQuantidade(produto, 1)
        );

        detalhes.append(titulo, controles);
        item.append(imagem, detalhes);
        listaItens.append(item);
      }

      if (quantidadeTotal === 0) {
        const vazio = document.createElement("p");
        vazio.className = "vazio";
        vazio.textContent =
          "Seu carrinho está esperando! Escolha suas marmitas favoritas.";

        listaItens.append(vazio);
      }

      contador.textContent = quantidadeTotal;
      totalElemento.textContent = dinheiro(calcularTotal());
      finalizar.disabled = quantidadeTotal === 0;
    }

    function montarCardapio() {
      for (const produto of produtos) {
        const card = document.createElement("article");
        card.className = "produto";

        const imagem = document.createElement("img");
        imagem.className = "foto-produto";
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.loading = "lazy";
        imagem.width = 512;
        imagem.height = 512;

        const conteudo = document.createElement("div");
        conteudo.className = "conteudo";

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao;

        const linha = document.createElement("div");
        linha.className = "preco-linha";

        const preco = document.createElement("span");
        preco.className = "preco";
        preco.textContent = dinheiro(produto.preco);

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "adicionar";
        botao.textContent = "+ Adicionar";

        botao.setAttribute(
          "aria-label",
          `Adicionar ${produto.nome}`
        );

        botao.addEventListener("click", () => {
          alterarQuantidade(produto.id, 1);
        });

        linha.append(preco, botao);
        conteudo.append(nome, descricao, linha);
        card.append(imagem, conteudo);
        listaProdutos.append(card);
      }
    }

    function gerarResumo() {
      const linhas = ["Olá! Gostaria de pedir:", ""];

      for (const produto of produtos) {
        const quantidade = carrinho.get(produto.id) || 0;

        if (quantidade > 0) {
          linhas.push(
            `${quantidade}x ${produto.nome} — ` +
            dinheiro(produto.preco * quantidade)
          );
        }
      }

      linhas.push(
        "",
        `Total dos produtos: ${dinheiro(calcularTotal())}`,
        "Entrega: a combinar"
      );

      const textoObservacao = observacao.value.trim();

      if (textoObservacao) {
        linhas.push(`Observações: ${textoObservacao}`);
      }

      return linhas.join("\n");
    }

    finalizar.addEventListener("click", () => {
      if (carrinho.size === 0) return;

      resumoElemento.textContent = gerarResumo();
      statusElemento.textContent = "";
      janela.showModal();
    });

    document.getElementById("fechar").addEventListener(
      "click",
      () => janela.close()
    );

    document.getElementById("copiar").addEventListener(
      "click",
      async () => {
        try {
          await navigator.clipboard.writeText(
            resumoElemento.textContent
          );

          statusElemento.textContent = "Resumo copiado!";
        } catch {
          const selecao = window.getSelection();

          if (selecao) {
            const intervalo = document.createRange();
            intervalo.selectNodeContents(resumoElemento);
            selecao.removeAllRanges();
            selecao.addRange(intervalo);
          }

          statusElemento.textContent =
            "Copie o texto selecionado com Ctrl+C ou pela opção Copiar.";
        }
      }
    );

    montarCardapio();
    atualizarCarrinho();