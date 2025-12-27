// Gerar automaticamente 30 campos de membros
const listaMembros = document.getElementById("listaMembros");

for (let i = 1; i <= 30; i++) {
    const div = document.createElement("div");
    div.className = "membro";

    div.innerHTML = `
        <input type="text" placeholder="Nome do membro ${i}">
        <select>
            <option value="">Tipo</option>
            <option value="assiduo">Membro Assíduo</option>
            <option value="visitante">Visitante</option>
            <option value="membro">Membro</option>
        </select>
    `;

    listaMembros.appendChild(div);
}

// Validação do formulário
document.getElementById("relatorioForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const lider = document.getElementById("lider").value.trim();
    const nomeCelula = document.getElementById("nomeCelula").value.trim();
    const semana = document.getElementById("semana").value;

    if (lider === "" || nomeCelula === "" || semana === "") {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    // Validação dos membros
    const membros = document.querySelectorAll(".membro");
    for (const membro of membros) {
        const nome = membro.querySelector("input").value.trim();
        const tipo = membro.querySelector("select").value;

        if (tipo !== "" && nome === "") {
            alert("Se selecionar o tipo de membro, o nome deve ser preenchido.");
            return;
        }
    }

    // Exibir mensagem de sucesso
    document.getElementById("mensagemSucesso").textContent =
        "Relatório enviado com sucesso!";

    // Limpar formulário
    this.reset();
});
