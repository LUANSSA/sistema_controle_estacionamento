import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { iniciarReserva } from './Reservas.js'
import './Reservas.css'

export default function Reserva() {
  const iniciou = useRef(false)

  // Quando o HTML já está na tela, liga o JavaScript da página (reserva.js)
  useEffect(() => {
    if (iniciou.current) return
    iniciou.current = true
    iniciarReserva()
  }, [])

  return (
    <>
      <header className="topo">
        <div className="topo-titulo">
          <h1>Reservar vaga</h1>
          <p>Preencha os dados do proprietário, do veículo e da vaga desejada.</p>
        </div>
      </header>

      <section className="formulario-container" aria-labelledby="titulo-formulario">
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
        <form id="form-reserva" className="formulario" action="#" method="post" noValidate>
          {/* Placa de veículo */}
          <div className="campo">
            <label htmlFor="placa">Placa do veículo <span className="obrigatorio">*</span></label>
            <input type="text" id="placa" name="placa" placeholder="Ex.: ABC1D23" maxLength="7" autoComplete="off" required aria-describedby="dica-placa erro-placa" />
            <small id="dica-placa">Padrão antigo (ABC1234) ou Mercosul (ABC1D23).</small>
            <span id="erro-placa" className="campo-erro" role="alert"></span>
          </div>

          {/* Nome do proprietário */}
          <div className="campo">
            <label htmlFor="proprietario">Nome do proprietário <span className="obrigatorio">*</span></label>
            <input type="text" id="proprietario" name="proprietario" placeholder="Nome completo" autoComplete="off" required aria-describedby="erro-proprietario" />
            <span id="erro-proprietario" className="campo-erro" role="alert"></span>
          </div>

          {/* Número de apartamentos */}
          <div className="campo">
            <label htmlFor="apartamento">Número do apartamento <span className="obrigatorio">*</span></label>
            <input type="text" id="apartamento" name="apartamento" placeholder="Ex.: 101" inputMode="numeric" maxLength="4" autoComplete="off" required aria-describedby="erro-apartamento" />
            <span id="erro-apartamento" className="campo-erro" role="alert"></span>
          </div>

          {/* Blocos */}
          <div className="campo">
            <label htmlFor="bloco">Bloco <span className="obrigatorio">*</span></label>
            <select id="bloco" name="bloco" defaultValue="" required aria-describedby="erro-bloco">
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
            <input type="text" id="modelo" name="modelo" placeholder="Ex.: Toyota Corolla" autoComplete="off" required aria-describedby="erro-modelo" />
            <span id="erro-modelo" className="campo-erro" role="alert"></span>
          </div>

          {/* Cor do veículo */}
          <div className="campo">
            <label htmlFor="cor">Cor do veículo <span className="obrigatorio">*</span></label>
            <input type="text" id="cor" name="cor" placeholder="Ex.: Prata" autoComplete="off" required aria-describedby="erro-cor" />
            <span id="erro-cor" className="campo-erro" role="alert"></span>
          </div>

          {/* Vaga (as opções são preenchidas pelo reserva.js) */}
          <div className="campo campo--largura-total">
            <label htmlFor="vaga">Vaga <span className="obrigatorio">*</span></label>
            <select id="vaga" name="vaga" required aria-describedby="dica-vaga erro-vaga"></select>
            <small id="dica-vaga"></small>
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
      <dialog id="modal-reserva" className="modal" aria-labelledby="modal-titulo">
        <div className="modal-conteudo">
          <div className="modal-icone" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5"></path>
            </svg>
          </div>
          <h2 id="modal-titulo">Reserva realizada!</h2>
          <p className="modal-sub">Confira os dados da sua reserva abaixo.</p>

          <dl className="modal-dados">
            <div><dt>Data e hora</dt><dd id="m-data"></dd></div>
            <div><dt>Vaga</dt><dd id="m-vaga"></dd></div>
            <div><dt>Placa</dt><dd id="m-placa"></dd></div>
            <div><dt>Veículo</dt><dd id="m-veiculo"></dd></div>
            <div><dt>Proprietário</dt><dd id="m-proprietario"></dd></div>
            <div><dt>Residência</dt><dd id="m-residencia"></dd></div>
          </dl>

          <div className="modal-acoes">
            <button type="button" id="modal-fechar" className="botao botao--primario">Fechar</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
