const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS produtos (
                                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                nome TEXT,
                                                descricao TEXT,
                                                preco REAL,
                                                codigo_barras TEXT,
                                                quantidade INTEGER DEFAULT 0,
                                                quantidade_minima INTEGER DEFAULT 5
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS fornecedores (
                                                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                    nome TEXT,
                                                    cnpj TEXT,
                                                    endereco TEXT,
                                                    contato TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS produto_fornecedor (
                                                          produto_id INTEGER,
                                                          fornecedor_id INTEGER,
                                                          PRIMARY KEY (produto_id, fornecedor_id),
            FOREIGN KEY (produto_id) REFERENCES produtos(id),
            FOREIGN KEY (fornecedor_id) REFERENCES fornecedores(id)
            )
    `);
});

module.exports = db;