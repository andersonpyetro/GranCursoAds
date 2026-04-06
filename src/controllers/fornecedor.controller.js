const db = require('../database/database');

exports.listar = (req, res) => {
    db.all('SELECT * FROM fornecedores', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

exports.criar = (req, res) => {
    const { nome, cnpj, endereco, contato } = req.body;
    db.run(
        'INSERT INTO fornecedores (nome, cnpj, endereco, contato) VALUES (?, ?, ?, ?)',
        [nome, cnpj, endereco, contato],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID });
        }
    );
};

exports.atualizar = (req, res) => {
    const { nome, cnpj, endereco, contato } = req.body;
    db.run(
        'UPDATE fornecedores SET nome = ?, cnpj = ?, endereco = ?, contato = ? WHERE id = ?',
        [nome, cnpj, endereco, contato, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        }
    );
};

exports.deletar = (req, res) => {
    db.run('DELETE FROM fornecedores WHERE id = ?', [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
};