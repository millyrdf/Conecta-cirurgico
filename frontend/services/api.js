const API_URL = "http://localhost:3000";

async function requisicao(endpoint, opcoes = {}) {
    const resposta = await fetch(
        `${API_URL}${endpoint}`,
        opcoes
    );

    let dados = null;

    if (resposta.status !== 204) {
        dados = await resposta.json();
    }

    if (!resposta.ok) {
        const mensagem =
            dados?.mensagem ||
            "Erro ao comunicar com o servidor.";

        throw new Error(mensagem);
    }

    return dados;
}

async function listarInstrumentadores() {
    return requisicao("/instrumentadores");
}

async function criarInstrumentador(dados) {
    return requisicao("/instrumentadores", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

async function atualizarInstrumentador(id, dados) {
    return requisicao(`/instrumentadores/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

async function removerInstrumentador(id) {
    return requisicao(`/instrumentadores/${id}`, {
        method: "DELETE"
    });
}