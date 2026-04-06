import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Associacao() {
    const [produtos, setProdutos] = useState([]);
    const [fornecedores, setFornecedores] = useState([]);
    const [form, setForm] = useState({ produto_id: '', fornecedor_id: '' });

    useEffect(() => {
        axios.get('http://localhost:3000/api/produtos').then(res => setProdutos(res.data));
        axios.get('http://localhost:3000/api/fornecedores').then(res => setFornecedores(res.data));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:3000/api/associacao', form);
        alert('Associação criada com sucesso!');
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Associar Produto e Fornecedor</h2>
            <form onSubmit={handleSubmit}>
                <select name="produto_id" onChange={(e) => setForm({...form, produto_id: e.target.value})} required style={{ marginRight: '10px', padding: '5px' }}>
                    <option value="">Selecione um Produto</option>
                    {produtos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                </select>

                <select name="fornecedor_id" onChange={(e) => setForm({...form, fornecedor_id: e.target.value})} required style={{ marginRight: '10px', padding: '5px' }}>
                    <option value="">Selecione um Fornecedor</option>
                    {fornecedores.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                </select>

                <button type="submit" style={{ padding: '5px 10px' }}>Vincular</button>
            </form>
        </div>
    );
}

export default Associacao;