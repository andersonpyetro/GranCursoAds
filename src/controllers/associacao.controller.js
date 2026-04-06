const db = require('../database/database');

exports.associar = (req, res) => {
    const { produto_id, fornecedor_id } = req.body;
    db.run(
        'INSERT INTO produto_fornecedor (produto_id, fornecedor_id) VALUES (?, ?)',
        [produto_id, fornecedor_id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Associado com sucesso' });
        }
    );
};

exports.desassociar = (req, res) => {
    const { produto_id, fornecedor_id } = req.body;
    db.run(
        'DELETE FROM produto_fornecedor WHERE produto_id = ? AND fornecedor_id = ?',
        [produto_id, fornecedor_id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ deleted: this.changes });
        }
    );
};

exports.listarFornecedoresPorProduto = (req, res) => {
    const sql = `
        SELECT f.* FROM fornecedores f
        INNER JOIN produto_fornecedor pf ON f.id = pf.fornecedor_id
        WHERE pf.produto_id = ?
    `;
    db.all(sql, [req.params.produtoId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

exports.listarProdutosPorFornecedor = (req, res) => {
    const sql = `
        SELECT p.* FROM produtos p
        INNER JOIN produto_fornecedor pf ON p.id = pf.produto_id
        WHERE pf.fornecedor_id = ?
    `;
    db.all(sql, [req.params.fornecedorId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};