import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Páginas
import MainLayout from './layouts/MainLayout.jsx';
import Login from './pages/Login/Login.jsx';

import ReservaFormulario from './pages/Reservas/ReservaFormulario.jsx'
import ReservaListagem from './pages/Reservas/ReservaListagem.jsx'

import VagasListagem from './pages/Vagas/VagasListagem.jsx';
import VeiculosListagem from './pages/Veiculos/VeiculosListagem.jsx';
import ResidenciasListagem from './pages/Residencias/ResidenciasListagem.jsx';
import MinhaConta from './pages/MinhaConta/MinhaConta.jsx';


function App() {
  // Rotas da aplicação
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas que possuem o layout padrão */}
        <Route element={<MainLayout></MainLayout>}>
          <Route path="/reservas" element={<ReservaFormulario />} />
          <Route path="/reservas-listagem" element={<ReservaListagem />} />
          <Route path="/reservas/:indice/editar" element={<ReservaFormulario />} />
          <Route path="/vagas" element={<VagasListagem />} />
          <Route path="/veiculos" element={<VeiculosListagem />} />
          <Route path="/residencias" element={<ResidenciasListagem />} />
          <Route path="/minha-conta" element={<MinhaConta />} />
        </Route>
        {/* Rotas que não possuem o layout padrão */}
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
