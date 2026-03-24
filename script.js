// 1. Captura de Elementos
const form = document.getElementById("formCadastro");
const inputNome = document.getElementById("nome");
const listaAlunos = document.getElementById("listaAlunos");

// 2. Variáveis de Controle
let alunos = [];
let indiceEdicao = null;

// 3. Evento de Envio (Create e Update)
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Impede recarga da página
    const nomeDigitado = inputNome.value.trim();

    if (nomeDigitado === "") {
        alert("Digite um nome válido.");
        return;
    }

    if (indiceEdicao === null) {
        // CREATE: Adiciona novo
        alunos.push(nomeDigitado);
    } else {
        // UPDATE: Substitui o existente
        alunos[indiceEdicao] = nomeDigitado;
        indiceEdicao = null; // Reseta o modo de edição
    }

    inputNome.value = ""; // Limpa o campo
    renderizarLista();    // Atualiza a tela
});

// 4. Função de Listagem (Read)
function renderizarLista() {
    listaAlunos.innerHTML = ""; // Limpa para não duplicar

    alunos.forEach(function (aluno, indice) {
        listaAlunos.innerHTML += `
            <li>
                <span>${aluno}</span>
                <div class="acoes">
                    <button onclick="editarAluno(${indice})">Editar</button>
                    <button onclick="excluirAluno(${indice})">Excluir</button>
                </div>
            </li>`;
    });
}

// 5. Funções de Ação (Update e Delete)
function editarAluno(indice) {
    inputNome.value = alunos[indice]; // Joga o nome no input
    indiceEdicao = indice;            // Salva qual posição estamos editando
}

function excluirAluno(indice) {
    alunos.splice(indice, 1); // Remove 1 item da posição
    renderizarLista();        // Atualiza a tela
}
