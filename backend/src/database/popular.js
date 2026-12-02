const db = require("./database");

const instrumentadores = [
    {
        nome: "Mariana Souza",
        email: "mariana.souza@email.com",
        formacao: "Técnico em Instrumentação Cirúrgica",
        especialidade: "Ortopedia",
        experiencia: "Mais de 5 anos",
        cidade: "Curitiba"
    },
    {
        nome: "Carlos Mendes",
        email: "carlos.mendes@email.com",
        formacao: "Técnico em Instrumentação Cirúrgica",
        especialidade: "Cardiologia",
        experiencia: "De 2 a 5 anos",
        cidade: "Curitiba"
    },
    {
        nome: "Fernanda Lima",
        email: "fernanda.lima@email.com",
        formacao: "Técnico em Enfermagem e Instrumentação Cirúrgica",
        especialidade: "Neurocirurgia",
        experiencia: "Mais de 5 anos",
        cidade: "São Paulo"
    },
    {
        nome: "Rafael Oliveira",
        email: "rafael.oliveira@email.com",
        formacao: "Técnico em Instrumentação Cirúrgica",
        especialidade: "Urologia",
        experiencia: "Até 2 anos",
        cidade: "Ponta Grossa"
    }
];

db.serialize(() => {

    db.run("DELETE FROM instrumentadores");

    const sql = `
        INSERT INTO instrumentadores
        (nome, email, formacao, especialidade, experiencia, cidade)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const statement = db.prepare(sql);

    instrumentadores.forEach((instrumentador) => {
        statement.run(
            instrumentador.nome,
            instrumentador.email,
            instrumentador.formacao,
            instrumentador.especialidade,
            instrumentador.experiencia,
            instrumentador.cidade
        );
    });

    statement.finalize(() => {
        console.log("Banco populado com sucesso.");

        db.close();
    });

});