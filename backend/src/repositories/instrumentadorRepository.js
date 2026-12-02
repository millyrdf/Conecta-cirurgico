const db = require("../database/database");

function listarTodos() {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM instrumentadores ORDER BY nome";

        db.all(sql, [], (erro, registros) => {
            if (erro) {
                reject(erro);
                return;
            }

            resolve(registros);
        });
    });
}

function buscarPorId(id) {
    return new Promise((resolve, reject) => {
        const sql =
            "SELECT * FROM instrumentadores WHERE id = ?";

        db.get(sql, [id], (erro, registro) => {
            if (erro) {
                reject(erro);
                return;
            }

            resolve(registro);
        });
    });
}
function criar(instrumentador) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO instrumentadores
            (nome, email, formacao, especialidade, experiencia, cidade)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const valores = [
            instrumentador.nome,
            instrumentador.email,
            instrumentador.formacao,
            instrumentador.especialidade,
            instrumentador.experiencia,
            instrumentador.cidade
        ];

        db.run(sql, valores, function (erro) {
            if (erro) {
                reject(erro);
                return;
            }

            resolve({
                id: this.lastID,
                ...instrumentador
            });
        });
    });
}
function atualizar(id, instrumentador) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE instrumentadores
            SET nome = ?,
                email = ?,
                formacao = ?,
                especialidade = ?,
                experiencia = ?,
                cidade = ?
            WHERE id = ?
        `;

        const valores = [
            instrumentador.nome,
            instrumentador.email,
            instrumentador.formacao,
            instrumentador.especialidade,
            instrumentador.experiencia,
            instrumentador.cidade,
            id
        ];

        db.run(sql, valores, function (erro) {
            if (erro) {
                reject(erro);
                return;
            }

            resolve(this.changes);
        });
    });
}
function remover(id) {
    return new Promise((resolve, reject) => {
        const sql =
            "DELETE FROM instrumentadores WHERE id = ?";

        db.run(sql, [id], function (erro) {
            if (erro) {
                reject(erro);
                return;
            }

            resolve(this.changes);
        });
    });
}
module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    remover

};