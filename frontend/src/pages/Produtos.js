import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/produtos';

function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [form, setForm] = useState({ nome: '', descricao: '', preco: '', codigo_barras: '' });

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        const res = await axios.get(API_URL);
        setProdutos(res.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(API_URL, form);
        setForm({ nome: '', descricao: '', preco: '', codigo_barras: '' });
        carregarProdutos();
    };

    const deletar = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        carregarProdutos();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Gerenciar Produtos</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="preco" type="number" step="0.01" placeholder="Preço" value={form.preco} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="codigo_barras" placeholder="Cód. Barras" value={form.codigo_barras} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <button type="submit">Salvar Produto</button>
            </form>
            <table border="1" cellPadding="10">
                <thead>
                <tr>
                    <th>Nome</th>
                    <th>Descrição</th>
                    <th>Preço</th>
                    <th>Código</th>
                    <th>Ação</th>
                </tr>
                </thead>
                <tbody>
                {produtos.map(p => (
                    <tr key={p.id}>
                        <td>{p.nome}</td>
                        <td>{p.descricao}</td>
                        <td>R$ {p.preco}</td>
                        <td>{p.codigo_barras}</td>
                        <td><button onClick={() => deletar(p.id)}>Deletar</button></td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default Produtos;