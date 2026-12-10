import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './ReservaFormulario.css';

// Formulário de reserva de vagas
export default function ReservaFormulario() {

  // Referência usada para abrir o modal
  const modalRef = useRef(null);

  // Armazena os dados digitados no formulário
  const [reserva, setReserva] = useState({
    placa: "",
    proprietario: "",
    apartamento: "",
    bloco: "",
    modelo: "",
    cor: "",
    vaga: "",
  });

  // Armazena os dados exibidos no modal
  const [reservaSalva, setReservaSalva] = useState(null);

  // Atualiza os campos quando eles são alterados
  const atualizarAlteracao = (e) => {
    const { name, value } = e.target;
    setReserva({ ...reserva, [name]: value });
  };

  // Salva a reserva
  const salvarReserva = (e) => {
    e.preventDefault();

    // Validação dos campos para evitar envio de dados inválidos
    if (!reserva.placa || !reserva.proprietario || !reserva.apartamento || !reserva.bloco || !reserva.modelo || !reserva.cor || !reserva.vaga) {
      alert("Preencha todos os campos!");
      return;
    }

    // Acrescenta a data e hora à reserva
    const novaReserva = { ...reserva, data: new Date().toLocaleString("pt-BR") };

    // Recupera as reservas já cadastradas no LocalStorage
    const reservaCadastrada = JSON.parse(localStorage.getItem("reserva")) || [];

    // Adiciona um novo item a lista de reservas
    reservaCadastrada.push(novaReserva);

    // Grava a lista atualizada no LocalStorage
    localStorage.setItem("reserva", JSON.stringify(reservaCadastrada));

    // Exibe o modal de confirmação
    setReservaSalva(novaReserva);
    modalRef.current.showModal();

    // Limpa os campos após o cadastro
    setReserva({
      placa: "",
      proprietario: "",
      apartamento: "",
      bloco: "",
      modelo: "",
      cor: "",
      vaga: "",
    });
  };

  return (
    <>
      {/* Cabeçalho da página */}
      <header className="topo">
        <div className="topo-titulo">
          <h1>Reservar vaga</h1>
          <p>Preencha os dados do proprietário, do veículo e da vaga desejada.</p>
        </div>
      </header>

      <section className="formulario-container" aria-labelledby="titulo-formulario">
        {/* Cabeçalho do formulário */}
        <div className="formulario-cabecalho">
          <div className="formulario-icone" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3"></rect>
              <path d="M9 7v10M9 7h3a3 3 0 0 1 0 6H9"></path>
            </svg>
          </div>
          <div>
            <h2 id="titulo-formulario">Informações da reserva</h2>
            <p>Os campos marcados com <span className="obrigatorio">*</span> são obrigatórios.</p>
          </div>
        </div>

        {/* Formulário */}
        <form id="form-reserva" className="formulario" noValidate onSubmit={salvarReserva}>
          {/* Placa de veículo */}
          <div className="campo">
            <label htmlFor="placa">Placa do veículo <span className="obrigatorio">*</span></label>
            <input type="text" id="placa" name="placa" value={reserva.placa} placeholder="Ex.: ABC1D23" maxLength="7" autoComplete="off" required aria-describedby="dica-placa erro-placa" onChange={atualizarAlteracao} />
            <small id="dica-placa">Padrão antigo (ABC1234) ou Mercosul (ABC1D23).</small>
            <span id="erro-placa" className="campo-erro" role="alert"></span>
          </div>

          {/* Nome do proprietário */}
          <div className="campo">
            <label htmlFor="proprietario">Nome do proprietário <span className="obrigatorio">*</span></label>
            <input type="text" id="proprietario" name="proprietario" value={reserva.proprietario} placeholder="Nome completo" autoComplete="off" required aria-describedby="erro-proprietario" onChange={atualizarAlteracao} />
            <span id="erro-proprietario" className="campo-erro" role="alert"></span>
          </div>

          {/* Número de apartamentos */}
          <div className="campo">
            <label htmlFor="apartamento">Número do apartamento <span className="obrigatorio">*</span></label>
            <input type="text" id="apartamento" name="apartamento" value={reserva.apartamento} placeholder="Ex.: 101" inputMode="numeric" maxLength="4" autoComplete="off" required aria-describedby="erro-apartamento" onChange={atualizarAlteracao} />
            <span id="erro-apartamento" className="campo-erro" role="alert"></span>
          </div>

          {/* Blocos */}
          <div className="campo">
            <label htmlFor="bloco">Bloco <span className="obrigatorio">*</span></label>
            <select id="bloco" name="bloco" value={reserva.bloco} required aria-describedby="erro-bloco" onChange={atualizarAlteracao}>
              <option value="" disabled>Selecione o bloco</option>
              <option value="A">Bloco A</option>
              <option value="B">Bloco B</option>
              <option value="C">Bloco C</option>
            </select>
            <span id="erro-bloco" className="campo-erro" role="alert"></span>
          </div>

          {/* Modelo de veículo */}
          <div className="campo">
            <label htmlFor="modelo">Modelo do veículo <span className="obrigatorio">*</span></label>
            <input type="text" id="modelo" name="modelo" value={reserva.modelo} placeholder="Ex.: Toyota Corolla" autoComplete="off" required aria-describedby="erro-modelo" onChange={atualizarAlteracao} />
            <span id="erro-modelo" className="campo-erro" role="alert"></span>
          </div>

          {/* Cor do veículo */}
          <div className="campo">
            <label htmlFor="cor">Cor do veículo <span className="obrigatorio">*</span></label>
            <input type="text" id="cor" name="cor" value={reserva.cor} placeholder="Ex.: Prata" autoComplete="off" required aria-describedby="erro-cor" onChange={atualizarAlteracao} />
            <span id="erro-cor" className="campo-erro" role="alert"></span>
          </div>

          {/* Vaga */}
          <div className="campo campo--largura-total">
            <label htmlFor="vaga">Vaga <span className="obrigatorio">*</span></label>
            <select id="vaga" name="vaga" value={reserva.vaga} required aria-describedby="erro-vaga" onChange={atualizarAlteracao}>
              <option value="" disabled>Selecione a vaga</option>
              <option value="VAGA 1">VAGA 1</option>
              <option value="VAGA 2">VAGA 2</option>
              <option value="VAGA 3">VAGA 3</option>
            </select>
            <span id="erro-vaga" className="campo-erro" role="alert"></span>
          </div>

          {/* Salvar reserva */}
          <div className="formulario-acoes campo--largura-total">
            <Link to="/vagas" className="botao botao--secundario">Cancelar</Link>
            <button type="submit" className="botao botao--primario">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5"></path>
              </svg>
              Salvar reserva
            </button>
          </div>
        </form>
      </section>

      {/* Modal de confirmação */}
      <dialog ref={modalRef} className="modal" aria-labelledby="modal-titulo">
        <div className="modal-conteudo">
          {/* Ícone de confirmação */}
          <div className="modal-icone" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5"></path>
            </svg>
          </div>
          <h2 id="modal-titulo">Reserva realizada!</h2>
          <p className="modal-sub">Confira os dados da sua reserva abaixo.</p>

          {/* Dados da reserva */}
          <dl className="modal-dados">
            <div><dt>Data e hora</dt><dd>{reservaSalva?.data}</dd></div>
            <div><dt>Vaga</dt><dd>{reservaSalva?.vaga}</dd></div>
            <div><dt>Placa</dt><dd>{reservaSalva?.placa}</dd></div>
            <div><dt>Veículo</dt><dd>{reservaSalva?.modelo} - {reservaSalva?.cor}</dd></div>
            <div><dt>Proprietário</dt><dd>{reservaSalva?.proprietario}</dd></div>
            <div><dt>Residência</dt><dd>Apto {reservaSalva?.apartamento}, Bloco {reservaSalva?.bloco}</dd></div>
          </dl>

          {/* Fechar modal */}
          <form method="dialog" className="modal-acoes">
            <button className="botao botao--primario">Fechar</button>
          </form>
        </div>
      </dialog>
    </>
  );
}