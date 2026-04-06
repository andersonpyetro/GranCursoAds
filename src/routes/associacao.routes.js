const express = require('express');
const router = express.Router();
const associacaoController = require('../controllers/associacao.controller');

router.post('/associacao', associacaoController.associar);
router.delete('/associacao', associacaoController.desassociar);
router.get('/associacao/produto/:produtoId/fornecedores', associacaoController.listarFornecedoresPorProduto);
router.get('/associacao/fornecedor/:fornecedorId/produtos', associacaoController.listarProdutosPorFornecedor);

module.exports = router;