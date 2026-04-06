import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Produtos from './pages/Produtos';
import Fornecedores from './pages/Fornecedores';
import Associacao from './pages/Associacao';

function App() {
  return (
      <BrowserRouter>
        <div>
          <nav style={{ padding: '20px', backgroundColor: '#f0f0f0', marginBottom: '20px' }}>
            <Link to="/" style={{ marginRight: '15px', fontWeight: 'bold', textDecoration: 'none', color: '#333' }}>Produtos</Link>
            <Link to="/fornecedores" style={{ marginRight: '15px', fontWeight: 'bold', textDecoration: 'none', color: '#333' }}>Fornecedores</Link>
            <Link to="/associacao" style={{ fontWeight: 'bold', textDecoration: 'none', color: '#333' }}>Associação</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Produtos />} />
            <Route path="/fornecedores" element={<Fornecedores />} />
            <Route path="/associacao" element={<Associacao />} />
          </Routes>
        </div>
      </BrowserRouter>
  );
}

export default App;