const express = require('express');
const cors = require('cors');
const produtoRoutes = require('./src/routes/produto.routes');
const fornecedorRoutes = require('./src/routes/fornecedor.routes');
const associacaoRoutes = require('./src/routes/associacao.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API do Projeto Integrador rodando.');
});

app.use('/api', produtoRoutes);
app.use('/api', fornecedorRoutes);
app.use('/api', associacaoRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});