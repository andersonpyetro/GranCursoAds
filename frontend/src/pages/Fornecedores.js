import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/fornecedores';

function Fornecedores() {
    const [fornecedores, setFornecedores] = useState([]);
    const [form, setForm] = useState({ nome: '', cnpj: '', endereco: '', contato: '' });

    useEffect(() => {
        carregarFornecedores();
    }, []);

    const carregarFornecedores = async () => {
        const res = await axios.get(API_URL);
        setFornecedores(res.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(API_URL, form);
        setForm({ nome: '', cnpj: '', endereco: '', contato: '' });
        carregarFornecedores();
    };

    const deletar = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        carregarFornecedores();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Gerenciar Fornecedores</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="cnpj" placeholder="CNPJ" value={form.cnpj} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="endereco" placeholder="Endereço" value={form.endereco} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <input name="contato" placeholder="Contato" value={form.contato} onChange={handleChange} required style={{ marginRight: '5px' }} />
                <button type="submit">Salvar Fornecedor</button>
            </form>
            <table border="1" cellPadding="10">
                <thead>
                <tr>
                    <th>Nome</th>
                    <th>CNPJ</th>
                    <th>Endereço</th>
                    <th>Contato</th>
                    <th>Ação</th>
                </tr>
                </thead>
                <tbody>
                {fornecedores.map(f => (
                    <tr key={f.id}>
                        <td>{f.nome}</td>
                        <td>{f.cnpj}</td>
                        <td>{f.endereco}</td>
                        <td>{f.contato}</td>
                        <td><button onClick={() => deletar(f.id)}>Deletar</button></td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default Fornecedores;