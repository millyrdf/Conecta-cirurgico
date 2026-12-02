// ESCOLHA DO TIPO DE CADASTRO

const escolherMedico =
    document.getElementById("escolherMedico");

const escolherInstrumentador =
    document.getElementById("escolherInstrumentador");

const formularioMedico =
    document.getElementById("medico");

const formularioInstrumentador =
    document.getElementById("instrumentador");


// MOSTRAR FORMULÁRIO DE MÉDICO

if (escolherMedico) {

    escolherMedico.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            formularioMedico.hidden = false;
            formularioInstrumentador.hidden = true;

            formularioMedico.scrollIntoView({
                behavior: "smooth"
            });
        }
    );
}


// MOSTRAR FORMULÁRIO DE INSTRUMENTADOR

if (escolherInstrumentador) {

    escolherInstrumentador.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            formularioInstrumentador.hidden = false;
            formularioMedico.hidden = true;

            formularioInstrumentador.scrollIntoView({
                behavior: "smooth"
            });
        }
    );
}


// CADASTRAR INSTRUMENTADOR

const formInstrumentador =
    document.getElementById("formInstrumentador");

const mensagemCadastro =
    document.getElementById("mensagemCadastro");

if (formInstrumentador) {

    formInstrumentador.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            mensagemCadastro.textContent =
                "Cadastrando...";

            const dados = {

                nome:
                    document.getElementById("nome").value,

                email:
                    document.getElementById("email").value,

                formacao:
                    document.getElementById("formacao").value,

                especialidade:
                    document.getElementById("especialidade").value,

                experiencia:
                    document.getElementById("experiencia").value,

                cidade:
                    document.getElementById("cidade").value
            };

            try {

                const novoInstrumentador =
                    await criarInstrumentador(dados);

                mensagemCadastro.textContent =
                    `Cadastro realizado com sucesso! ID: ${novoInstrumentador.id}`;

                formInstrumentador.reset();

            } catch (erro) {

                mensagemCadastro.textContent =
                    erro.message;
            }
        }
    );
}


// LISTAR INSTRUMENTADORES

const listaInstrumentadores =
    document.getElementById("listaInstrumentadores");

const statusInstrumentadores =
    document.getElementById("statusInstrumentadores");


async function carregarInstrumentadores() {

    if (!listaInstrumentadores) {
        return;
    }

    statusInstrumentadores.textContent =
        "Carregando instrumentadores...";

    try {

        const instrumentadores =
            await listarInstrumentadores();

        listaInstrumentadores.innerHTML = "";

        if (instrumentadores.length === 0) {

            statusInstrumentadores.textContent =
                "Nenhum instrumentador cadastrado.";

            return;
        }

        statusInstrumentadores.textContent = "";


        // CRIAR OS CARDS

        instrumentadores.forEach(
            function (instrumentador) {

                const card =
                    document.createElement("div");

                card.classList.add(
                    "card-profissional"
                );

                card.innerHTML = `
                    <h3>
                        ${instrumentador.nome}
                    </h3>

                    <p>
                        <strong>Especialidade:</strong>
                        ${instrumentador.especialidade}
                    </p>

                    <p>
                        <strong>Experiência:</strong>
                        ${instrumentador.experiencia}
                    </p>

                    <p>
                        <strong>Cidade:</strong>
                        ${instrumentador.cidade}
                    </p>

                    <button
                        class="botao-editar"
                        data-id="${instrumentador.id}"
                    >
                        Editar
                    </button>

                    <button
                        class="botao-excluir"
                        data-id="${instrumentador.id}"
                    >
                        Excluir
                    </button>
                `;

                listaInstrumentadores.appendChild(
                    card
                );
            }
        );


        // BOTÕES EDITAR

        const botoesEditar =
            document.querySelectorAll(
                ".botao-editar"
            );

        botoesEditar.forEach(
            function (botao) {

                botao.addEventListener(
                    "click",
                    async function () {

                        const id =
                            botao.dataset.id;

                        const instrumentador =
                            instrumentadores.find(
                                function (item) {

                                    return String(item.id) ===
                                        String(id);
                                }
                            );

                        const novaCidade =
                            prompt(
                                "Digite a nova cidade:",
                                instrumentador.cidade
                            );

                        if (novaCidade === null) {
                            return;
                        }

                        if (
                            novaCidade.trim() === ""
                        ) {

                            alert(
                                "A cidade não pode ficar vazia."
                            );

                            return;
                        }

                        try {

                            await atualizarInstrumentador(
                                id,
                                {
                                    cidade:
                                        novaCidade.trim()
                                }
                            );

                            await carregarInstrumentadores();

                        } catch (erro) {

                            statusInstrumentadores.textContent =
                                `Erro: ${erro.message}`;
                        }
                    }
                );
            }
        );


        // BOTÕES EXCLUIR

        const botoesExcluir =
            document.querySelectorAll(
                ".botao-excluir"
            );

        botoesExcluir.forEach(
            function (botao) {

                botao.addEventListener(
                    "click",
                    async function () {

                        const id =
                            botao.dataset.id;

                        const confirmar =
                            confirm(
                                "Deseja realmente excluir este instrumentador?"
                            );

                        if (!confirmar) {
                            return;
                        }

                        try {

                            await removerInstrumentador(
                                id
                            );

                            await carregarInstrumentadores();

                        } catch (erro) {

                            statusInstrumentadores.textContent =
                                `Erro: ${erro.message}`;
                        }
                    }
                );
            }
        );

    } catch (erro) {

        statusInstrumentadores.textContent =
            `Erro: ${erro.message}`;
    }
}


carregarInstrumentadores();