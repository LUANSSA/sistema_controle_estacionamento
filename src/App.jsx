import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

// Páginas
import MainLayout from './layouts/MainLayout.jsx';
import Login from './pages/Login/Login.jsx';
import Reservas from './pages/Reservas/Reservas.jsx'
import VagasListagem from './pages/Vagas/VagasListagem.jsx';
import VeiculosListagem from './pages/Veiculos/VeiculosListagem.jsx';
import ResidenciasListagem from './pages/Residencias/ResidenciasListagem.jsx';
import MinhaConta from './pages/MinhaConta/MinhaConta.jsx';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout></MainLayout>}>
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/vagas" element={<VagasListagem />} />
          <Route path="/veiculos" element={<VeiculosListagem />} />
          <Route path="/residencias" element={<ResidenciasListagem />} />
          <Route path="/minha-conta" element={<MinhaConta />} />
        </Route>
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
