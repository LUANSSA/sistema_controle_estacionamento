import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ReservaListagem.css';

// Listagem das reservas cadastradas
export default function ReservaListagem() {

  // Recupera as reservas já cadastradas no LocalStorage
  const [reservas] = useState(() => JSON.parse(localStorage.getItem("reserva")) || []);

  return (
    <>
      {/* Cabeçalho da página */}
      <header className="topo">
        <div className="topo-titulo">
          <h1>Reservas</h1>
          <p>Confira as vagas reservadas no condomínio.</p>
        </div>
      </header>

      <section className="listagem-container" aria-labelledby="titulo-listagem">
        {/* Cabeçalho da listagem */}
        <div className="listagem-cabecalho">
          <div>
            <h2 id="titulo-listagem">Reservas cadastradas</h2>
            <p>Total: {reservas.length}</p>
          </div>
          <Link to="/reservas" className="botao botao--primario">Nova reserva</Link>
        </div>

        {/* Mensagem exibida quando não há reservas */}
        {reservas.length === 0 ? (
          <p className="listagem-vazia">Nenhuma reserva cadastrada.</p>
        ) : (
          /* Tabela de reservas */
          <div className="tabela-rolagem">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Vaga</th>
                  <th>Placa</th>
                  <th>Veículo</th>
                  <th>Proprietário</th>
                  <th>Residência</th>
                  <th>Data e hora</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((item, indice) => (
                  <tr key={indice}>
                    <td>{item.vaga}</td>
                    <td>{item.placa}</td>
                    <td>{item.modelo} - {item.cor}</td>
                    <td>{item.proprietario}</td>
                    <td>Apto {item.apartamento}, Bloco {item.bloco}</td>
                    <td>{item.data || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}