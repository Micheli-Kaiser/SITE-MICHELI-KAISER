// Lista de botões com imagens
const botoes = [
    { texto: "Comprar", img: "imagc:\Users\Capuzzo\Downloads\6463788.pngens/comprar.png" },
    { texto: "Ver Produtos", img: "imagens/produtos.png" },
    { texto: "Fale Conosco", img: "imagens/contato.png" },
    { texto: "Catálogo", img: "imagens/catalogo.png" } // novo botão
];

// Seleciona o container dos botões
const container = document.getElementById("botoes-container");

// Cria cada botão dinamicamente
botoes.forEach(item => {
    const botao = document.createElement("button");
    botao.classList.add("botao-rosa");

    // Cria a imagem
    const imagem = document.createElement("img");
    imagem.src = item.img;
    imagem.alt = item.texto;
    imagem.style.width = "16px";
    imagem.style.height = "16px";
    imagem.style.marginRight = "5px";
    imagem.style.verticalAlign = "middle";

    // Adiciona a imagem e o texto ao botão
    botao.appendChild(imagem);
    const textoBotao = document.createTextNode(item.texto);
    botao.appendChild(textoBotao);

    // Funcionalidade simples de clique
    botao.addEventListener("click", () => {
        alert(`Você clicou em "${item.texto}"!`);
    });

    // Adiciona ao container
    container.appendChild(botao);
});