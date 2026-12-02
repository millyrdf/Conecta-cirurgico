const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./database/database");

const instrumentadorRoutes =
    require("./routes/instrumentadorRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/instrumentadores",
    instrumentadorRoutes
);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API Conecta Cirúrgico funcionando!"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});