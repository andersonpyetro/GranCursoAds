const db = require('../database/database');

exports.listar = (req, res) => {
    db.all('SELECT * FROM produtos', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

exports.criar = (req, res) => {
    const { nome, descricao, preco, codigo_barras } = req.body;
    db.run(
        'INSERT INTO produtos (nome, descricao, preco, codigo_barras) VALUES (?, ?, ?, ?)',
        [nome, descricao, preco, codigo_barras],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID });
        }
    );
};

exports.atualizar = (req, res) => {
    const { nome, descricao, preco, codigo_barras } = req.body;
    db.run(
        'UPDATE produtos SET nome = ?, descricao = ?, preco = ?, codigo_barras = ? WHERE id = ?',
        [nome, descricao, preco, codigo_barras, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        }
    );
};

exports.deletar = (req, res) => {
    db.run('DELETE FROM produtos WHERE id = ?', [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
};

exports.atualizarEstoque = (req, res) => {
    const { quantidade } = req.body;
    db.run(
        'UPDATE produtos SET quantidade = quantidade + ? WHERE id = ?',
        [quantidade, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Estoque atualizado', updated: this.changes });
        }
    );
};

exports.listarEstoqueBaixo = (req, res) => {
    db.all('SELECT * FROM produtos WHERE quantidade <= quantidade_minima', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};