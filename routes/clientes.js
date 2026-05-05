const express = require("express");
const router = express.Router();
const service = require("../services/clienteService");


// CREATE
router.post("/", (req, res) => {
    try {
        const cliente = service.adicionar(req.body);
        res.status(201).json(cliente);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
});


// LISTAR
router.get("/", (req, res) => {
    res.json(service.listar());
});


// BUSCAR
router.get("/:cpfCnpj", (req, res) => {
    try {
        const cliente = service.buscarPorCpfCnpj(req.params.cpfCnpj);
        res.json(cliente);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
});


// UPDATE
router.put("/:cpfCnpj", (req, res) => {
    try {
        const cliente = service.atualizar(req.params.cpfCnpj, req.body);
        res.json(cliente);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
});


// DELETE
router.delete("/:cpfCnpj", (req, res) => {
    try {
        const resultado = service.remover(req.params.cpfCnpj);
        res.json(resultado);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
});

module.exports = router;