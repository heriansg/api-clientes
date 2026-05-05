
// Importa o framework Express (facilita criar API)
const express = require("express");

// Cria a aplicação
const app = express();

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Importa as rotas
const clientesRoutes = require("./routes/clientes");

// Define que tudo que começa com /clientes vai para esse arquivo
app.use("/clientes", clientesRoutes);

// Sobe o servidor na porta 3000
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

// aqui você só “liga” a API.