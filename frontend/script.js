// ESCOLHA DO TIPO DE CADASTRO

const escolherMedico =
    document.getElementById("escolherMedico");

const escolherInstrumentador =
    document.getElementById("escolherInstrumentador");

const formularioMedico =
    document.getElementById("medico");

const formularioInstrumentador =
    document.getElementById("instrumentador");


// MOSTRAR CADASTRO DE MÉDICO

if (escolherMedico && formularioMedico && formularioInstrumentador) {

    escolherMedico.addEventListener("click", function (event) {

        event.preventDefault();

        formularioMedico.hidden = false;
        formularioInstrumentador.hidden = true;

        formularioMedico.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// MOSTRAR CADASTRO DE INSTRUMENTADOR

if (
    escolherInstrumentador &&
    formularioMedico &&
    formularioInstrumentador
) {

    escolherInstrumentador.addEventListener("click", function (event) {

        event.preventDefault();

        formularioInstrumentador.hidden = false;
        formularioMedico.hidden = true;

        formularioInstrumentador.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// CADASTRAR INSTRUMENTADOR

const formInstrumentador =
    document.getElementById("formInstrumentador");

const mensagemCadastro =
    document.getElementById("mensagemCadastro");

if (formInstrumentador && mensagemCadastro) {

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


// ELEMENTOS DA PÁGINA INICIAL

const listaInstrumentadores =
    document.getElementById("listaInstrumentadores");

const statusInstrumentadores =
    document.getElementById("statusInstrumentadores");

const secaoEdicao =
    document.getElementById("edicaoInstrumentador");

const formEdicao =
    document.getElementById("formEdicao");

const mensagemEdicao =
    document.getElementById("mensagemEdicao");

const cancelarEdicao =
    document.getElementById("cancelarEdicao");

const filtroCidade =
    document.getElementById("filtroCidade");

const filtroEspecialidade =
    document.getElementById("filtroEspecialidade");

const limparFiltros =
    document.getElementById("limparFiltros");

let instrumentadoresCarregados = [];


// LISTAR INSTRUMENTADORES

async function carregarInstrumentadores() {

    if (!listaInstrumentadores || !statusInstrumentadores) {
        return;
    }

    statusInstrumentadores.textContent =
        "Carregando instrumentadores...";

    try {

        const instrumentadores =
            await listarInstrumentadores();

        instrumentadoresCarregados =
            instrumentadores;

        listaInstrumentadores.innerHTML = "";

        if (instrumentadores.length === 0) {

            statusInstrumentadores.textContent =
                "Nenhum instrumentador cadastrado.";

            return;
        }

        statusInstrumentadores.textContent = "";


        // CRIAR CARDS

        instrumentadores.forEach(function (instrumentador) {

            const card =
                document.createElement("div");

            card.classList.add(
                "card-profissional"
            );

            card.innerHTML = `
                <h3>${instrumentador.nome}</h3>

                <p>
                    <strong>Formação:</strong>
                    ${instrumentador.formacao}
                </p>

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
        });


        // BOTÕES EDITAR

        const botoesEditar =
            document.querySelectorAll(
                ".botao-editar"
            );

        botoesEditar.forEach(function (botao) {

            botao.addEventListener(
                "click",
                function () {

                    const id =
                        botao.dataset.id;

                    const instrumentador =
                        instrumentadores.find(
                            function (item) {

                                return String(item.id) ===
                                    String(id);
                            }
                        );

                    if (instrumentador) {
                        abrirFormularioEdicao(
                            instrumentador
                        );
                    }
                }
            );
        });


        // BOTÕES EXCLUIR

        const botoesExcluir =
            document.querySelectorAll(
                ".botao-excluir"
            );

        botoesExcluir.forEach(function (botao) {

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

                        await removerInstrumentador(id);

                        await carregarInstrumentadores();

                    } catch (erro) {

                        statusInstrumentadores.textContent =
                            `Erro: ${erro.message}`;
                    }
                }
            );
        });

        aplicarFiltros();

    } catch (erro) {

        statusInstrumentadores.textContent =
            `Erro: ${erro.message}`;
    }
}


// ABRIR FORMULÁRIO DE EDIÇÃO

function abrirFormularioEdicao(instrumentador) {

    if (
        !secaoEdicao ||
        !formEdicao ||
        !mensagemEdicao
    ) {
        return;
    }

    document.getElementById("editarId").value =
        instrumentador.id;

    document.getElementById("editarNome").value =
        instrumentador.nome;

    document.getElementById("editarEmail").value =
        instrumentador.email;

    document.getElementById("editarFormacao").value =
        instrumentador.formacao;

    document.getElementById("editarEspecialidade").value =
        instrumentador.especialidade;

    document.getElementById("editarExperiencia").value =
        instrumentador.experiencia;

    document.getElementById("editarCidade").value =
        instrumentador.cidade;

    mensagemEdicao.textContent = "";

    secaoEdicao.hidden = false;

    secaoEdicao.scrollIntoView({
        behavior: "smooth"
    });
}


// SALVAR EDIÇÃO

if (formEdicao && mensagemEdicao) {

    formEdicao.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            mensagemEdicao.textContent =
                "Salvando alterações...";

            const id =
                document.getElementById("editarId").value;

            const dados = {

                nome:
                    document.getElementById("editarNome").value,

                email:
                    document.getElementById("editarEmail").value,

                formacao:
                    document.getElementById("editarFormacao").value,

                especialidade:
                    document.getElementById(
                        "editarEspecialidade"
                    ).value,

                experiencia:
                    document.getElementById(
                        "editarExperiencia"
                    ).value,

                cidade:
                    document.getElementById(
                        "editarCidade"
                    ).value
            };

            try {

                await atualizarInstrumentador(
                    id,
                    dados
                );

                mensagemEdicao.textContent =
                    "Alterações salvas com sucesso!";

                await carregarInstrumentadores();

                setTimeout(function () {

                    secaoEdicao.hidden = true;

                }, 800);

            } catch (erro) {

                mensagemEdicao.textContent =
                    erro.message;
            }
        }
    );
}


// CANCELAR EDIÇÃO

if (
    cancelarEdicao &&
    secaoEdicao &&
    mensagemEdicao
) {

    cancelarEdicao.addEventListener(
        "click",
        function () {

            secaoEdicao.hidden = true;

            mensagemEdicao.textContent = "";
        }
    );
}


// FILTRAR INSTRUMENTADORES

function aplicarFiltros() {

    if (
        !listaInstrumentadores ||
        !statusInstrumentadores ||
        !filtroCidade ||
        !filtroEspecialidade
    ) {
        return;
    }

    const cidade =
        filtroCidade.value
            .trim()
            .toLowerCase();

    const especialidade =
        filtroEspecialidade.value;

    const cards =
        listaInstrumentadores.children;

    let quantidadeVisivel = 0;

    instrumentadoresCarregados.forEach(
        function (instrumentador, indice) {

            const correspondeCidade =
                cidade === "" ||
                instrumentador.cidade
                    .toLowerCase()
                    .includes(cidade);

            const correspondeEspecialidade =
                especialidade === "" ||
                instrumentador.especialidade ===
                    especialidade;

            const mostrar =
                correspondeCidade &&
                correspondeEspecialidade;

            if (cards[indice]) {
                cards[indice].hidden =
                    !mostrar;
            }

            if (mostrar) {
                quantidadeVisivel++;
            }
        }
    );

    if (
        instrumentadoresCarregados.length > 0 &&
        quantidadeVisivel === 0
    ) {

        statusInstrumentadores.textContent =
            "Nenhum profissional encontrado com esses filtros.";

    } else if (
        instrumentadoresCarregados.length > 0
    ) {

        statusInstrumentadores.textContent = "";
    }
}


// EVENTOS DOS FILTROS

if (filtroCidade) {

    filtroCidade.addEventListener(
        "input",
        aplicarFiltros
    );
}

if (filtroEspecialidade) {

    filtroEspecialidade.addEventListener(
        "change",
        aplicarFiltros
    );
}

if (
    limparFiltros &&
    filtroCidade &&
    filtroEspecialidade
) {

    limparFiltros.addEventListener(
        "click",
        function () {

            filtroCidade.value = "";
            filtroEspecialidade.value = "";

            aplicarFiltros();
        }
    );
}


// CARREGAR LISTA AO ABRIR A PÁGINA

carregarInstrumentadores();