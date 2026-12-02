const instrumentadorRepository =
    require("../repositories/instrumentadorRepository");

async function listarTodos() {
    return instrumentadorRepository.listarTodos();
}

async function buscarPorId(id) {
    return instrumentadorRepository.buscarPorId(id);
}
async function criar(dados) {
    const camposObrigatorios = [
        "nome",
        "email",
        "formacao",
        "especialidade",
        "experiencia",
        "cidade"
    ];

    for (const campo of camposObrigatorios) {
        if (
            !dados[campo] ||
            String(dados[campo]).trim() === ""
        ) {
            const erro = new Error(
                `O campo ${campo} é obrigatório.`
            );

            erro.status = 400;
            throw erro;
        }
    }
const emailValido =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailValido.test(dados.email)) {

    const erro = new Error(
        "Informe um e-mail válido."
    );

    erro.status = 400;
    throw erro;
}
    const novoInstrumentador = {
        nome: dados.nome.trim(),
        email: dados.email.trim(),
        formacao: dados.formacao.trim(),
        especialidade: dados.especialidade.trim(),
        experiencia: dados.experiencia.trim(),
        cidade: dados.cidade.trim()
    };

    return instrumentadorRepository.criar(
        novoInstrumentador
    );
}
async function atualizar(id, dados) {

        const camposPermitidos = [
        "nome",
        "email",
        "formacao",
        "especialidade",
        "experiencia",
        "cidade"
    ];

    for (const campo of camposPermitidos) {

        if (
            dados[campo] !== undefined &&
            String(dados[campo]).trim() === ""
        ) {
            const erro = new Error(
                `O campo ${campo} não pode ficar vazio.`
            );

            erro.status = 400;
            throw erro;
        }
    }
if (dados.email !== undefined) {

    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(dados.email)) {

        const erro = new Error(
            "Informe um e-mail válido."
        );

        erro.status = 400;
        throw erro;
    }
}
    const instrumentadorAtual =
        await instrumentadorRepository.buscarPorId(id);

    if (!instrumentadorAtual) {
        const erro = new Error(
            "Instrumentador não encontrado."
        );

        erro.status = 404;
        throw erro;
    }

    const instrumentadorAtualizado = {
        nome:
            dados.nome ?? instrumentadorAtual.nome,

        email:
            dados.email ?? instrumentadorAtual.email,

        formacao:
            dados.formacao ?? instrumentadorAtual.formacao,

        especialidade:
            dados.especialidade ??
            instrumentadorAtual.especialidade,

        experiencia:
            dados.experiencia ??
            instrumentadorAtual.experiencia,

        cidade:
            dados.cidade ?? instrumentadorAtual.cidade
    };

    await instrumentadorRepository.atualizar(
        id,
        instrumentadorAtualizado
    );

    return instrumentadorRepository.buscarPorId(id);
}
async function remover(id) {

    const instrumentador =
        await instrumentadorRepository.buscarPorId(id);

    if (!instrumentador) {
        const erro = new Error(
            "Instrumentador não encontrado."
        );

        erro.status = 404;
        throw erro;
    }

    await instrumentadorRepository.remover(id);
}
module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    remover
};