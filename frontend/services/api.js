const API_URL = "http://localhost:3000";


async function requisicao(endpoint, opcoes = {}) {

    let resposta;

    try {

        resposta = await fetch(
            `${API_URL}${endpoint}`,
            opcoes
        );

    } catch (erro) {

        throw new Error(
            "Não foi possível conectar ao servidor. Tente novamente."
        );
    }


    let dados = null;

    if (resposta.status !== 204) {

        try {

            dados = await resposta.json();

        } catch (erro) {

            throw new Error(
                "O servidor retornou uma resposta inválida."
            );
        }
    }


    if (!resposta.ok) {

        const mensagem =
            dados?.mensagem ||
            "Erro ao comunicar com o servidor.";

        throw new Error(mensagem);
    }


    return dados;
}


// LISTAR INSTRUMENTADORES

async function listarInstrumentadores() {

    return requisicao(
        "/instrumentadores"
    );
}


// CRIAR INSTRUMENTADOR

async function criarInstrumentador(dados) {

    return requisicao(
        "/instrumentadores",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify(dados)
        }
    );
}


// ATUALIZAR INSTRUMENTADOR

async function atualizarInstrumentador(
    id,
    dados
) {

    return requisicao(
        `/instrumentadores/${id}`,
        {
            method: "PATCH",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify(dados)
        }
    );
}


// REMOVER INSTRUMENTADOR

async function removerInstrumentador(id) {

    return requisicao(
        `/instrumentadores/${id}`,
        {
            method: "DELETE"
        }
    );
}