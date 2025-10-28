// Seleciona a seção onde o formulário será inserido
const sobre = document.getElementById("sobre");

// Cria o formulário
const form = document.createElement("form");
form.id = "form-cadastro";
form.style.marginTop = "20px";
form.style.textAlign = "center";

// Função para criar campos do formulário
function criarCampo(tipo, nome, placeholder) {
    const campo = document.createElement("input");
    campo.type = tipo;
    campo.name = nome;
    campo.placeholder = placeholder;
    campo.style.padding = "6px";
    campo.style.margin = "5px";
    campo.style.fontFamily = "Arial, sans-serif";
    campo.style.fontSize = "12px";
    campo.style.borderRadius = "4px";
    campo.style.border = "1px solid #ccc";
    return campo;
}

// Cria campos do formulário
const inputNome = criarCampo("text", "nome", "Digite seu nome");
const inputEmail = criarCampo("email", "email", "Digite seu e-mail");
const inputTelefone = criarCampo("tel", "telefone", "Digite seu telefone");

// Cria botão de envio
const botaoEnviar = document.createElement("button");
botaoEnviar.type = "submit";
botaoEnviar.textContent = "Cadastrar";
botaoEnviar.classList.add("botao-rosa"); // reutiliza estilo do botão rosa
botaoEnviar.style.fontSize = "10px";

// Adiciona os campos ao formulário
form.appendChild(inputNome);
form.appendChild(inputEmail);
form.appendChild(inputTelefone);
form.appendChild(document.createElement("br")); // quebra de linha
form.appendChild(botaoEnviar);

// Adiciona o formulário à seção
sobre.appendChild(form);

// Evento ao enviar o formulário
form.addEventListener("submit", function(event) {
    event.preventDefault(); // impede envio real
    alert(`Cadastro realizado!\nNome: ${inputNome.value}\nEmail: ${inputEmail.value}\nTelefone: ${inputTelefone.value}`);
    form.reset(); // limpa os campos
});