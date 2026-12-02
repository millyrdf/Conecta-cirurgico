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
    },
{

    nome: "Juliana Martins",
    email: "juliana.martins@email.com",
    formacao: "Técnico em Instrumentação Cirúrgica",
    especialidade: "Cirurgia geral",
    experiencia: "De 2 a 5 anos",
    cidade: "Curitiba"
},
{
    nome: "Lucas Ferreira",
    email: "lucas.ferreira@email.com",
    formacao: "Técnico em Enfermagem e Instrumentação Cirúrgica",
    especialidade: "Cirurgia vascular",
    experiencia: "Mais de 5 anos",
    cidade: "São Paulo"
},
{
    nome: "Camila Rodrigues",
    email: "camila.rodrigues@email.com",
    formacao: "Técnico em Instrumentação Cirúrgica",
    especialidade: "Ortopedia",
    experiencia: "De 2 a 5 anos",
    cidade: "Londrina"
},
{
    nome: "Bruno Almeida",
    email: "bruno.almeida@email.com",
    formacao: "Técnico em Instrumentação Cirúrgica",
    especialidade: "Cardiologia",
    experiencia: "Até 2 anos",
    cidade: "Curitiba"
}
]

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