import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import MainLayout from './layouts/MainLayout.jsx';
import Login from './pages/Login/Login.jsx';
import Reserva from './pages/Reserva/Reserva.jsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout></MainLayout>}>
          <Route path="/reserva" element={<Reserva />} />
        </Route>
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
