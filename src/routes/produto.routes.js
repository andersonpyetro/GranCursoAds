const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produto.controller');

router.get('/produtos/estoque/baixo', produtoController.listarEstoqueBaixo);
router.get('/produtos', produtoController.listar);
router.post('/produtos', produtoController.criar);
router.put('/produtos/:id', produtoController.atualizar);
router.delete('/produtos/:id', produtoController.deletar);
router.patch('/produtos/:id/estoque', produtoController.atualizarEstoque);

module.exports = router;