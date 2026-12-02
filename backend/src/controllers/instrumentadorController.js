const instrumentadorService =
    require("../services/instrumentadorService");

async function listarTodos(req, res) {
    try {
        const instrumentadores =
            await instrumentadorService.listarTodos();

        return res.status(200).json(instrumentadores);
    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao buscar instrumentadores."
        });
    }
}
async function buscarPorId(req, res) {
    try {
        const id = req.params.id;

        const instrumentador =
            await instrumentadorService.buscarPorId(id);

        if (!instrumentador) {
            return res.status(404).json({
                mensagem: "Instrumentador não encontrado."
            });
        }

        return res.status(200).json(instrumentador);

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao buscar instrumentador."
        });
    }
}

async function criar(req, res) {
    try {
        const instrumentador =
            await instrumentadorService.criar(req.body);

        return res.status(201).json(instrumentador);

    } catch (erro) {

        if (erro.status === 400) {
            return res.status(400).json({
                mensagem: erro.message
            });
        }

        if (erro.code === "SQLITE_CONSTRAINT") {
            return res.status(400).json({
                mensagem: "E-mail já cadastrado."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao cadastrar instrumentador."
        });
    }
}
async function atualizar(req, res) {
    try {

        const instrumentador =
            await instrumentadorService.atualizar(
                req.params.id,
                req.body
            );

        return res.status(200).json(instrumentador);

    } catch (erro) {

        if (erro.status === 400) {
            return res.status(400).json({
                mensagem: erro.message
            });
        }

        if (erro.status === 404) {
            return res.status(404).json({
                mensagem: erro.message
            });
        }

        if (erro.code === "SQLITE_CONSTRAINT") {
            return res.status(400).json({
                mensagem: "E-mail já cadastrado."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao atualizar instrumentador."
        });
    }
}
async function remover(req, res) {
    try {

        await instrumentadorService.remover(
            req.params.id
        );

        return res.status(204).send();

    } catch (erro) {

        if (erro.status === 400) {
    return res.status(400).json({
        mensagem: erro.message
    });
}

        if (erro.status === 404) {
            return res.status(404).json({
                mensagem: erro.message
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao remover instrumentador."
        });
    }
}
module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    remover
};