const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const caminhoBanco = path.resolve(
    __dirname,
    "../../../conecta-cirurgico.db"
);

const db = new sqlite3.Database(caminhoBanco, (erro) => {
    if (erro) {
        console.error("Erro ao conectar ao banco:", erro.message);
        return;
    }

    console.log("Banco de dados conectado.");
});

db.run(`
    CREATE TABLE IF NOT EXISTS instrumentadores (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        nome                TEXT NOT NULL,
        email               TEXT NOT NULL UNIQUE,
        formacao            TEXT NOT NULL,
        especialidade       TEXT NOT NULL,
        experiencia         TEXT NOT NULL,
        cidade              TEXT NOT NULL
    )
`);

module.exports = db;