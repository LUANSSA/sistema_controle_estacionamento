import { useLogin } from './Login.js';
import './Login.css';

function Login() {
  const {
    email,
    senha,
    avisoVisivel,
    manterConectado,
    setManterConectado,
    alterarEmail,
    alterarSenha,
    redirecionar
  } = useLogin();

  return (
    <div className="app">

      <aside className="hero">
        <img
          className="hero-fundo"
          src="/img/garagem2.png"
          alt=""
          aria-hidden="true"
        />

        <div className="hero-camada" aria-hidden="true"></div>

        <div className="hero-conteudo">

          <div className="brand">
            <div className="brand-logo">P</div>
            <div className="brand-name">Residencial Aurora</div>
          </div>

          <div className="hero-texto">
            <h2>Controle de estacionamento do condomínio</h2>
            <p>
              Reserve vagas, consulte os moradores cadastrados e veja
              o que está livre em um só lugar.
            </p>
          </div>

          <div className="faixa-vagas" aria-hidden="true">
            <div className="faixa-vaga faixa-vaga--cheia"></div>
            <div className="faixa-vaga"></div>
            <div className="faixa-vaga"></div>
            <div className="faixa-vaga faixa-vaga--cheia"></div>
            <div className="faixa-vaga"></div>
            <div className="faixa-vaga faixa-vaga--cheia"></div>
          </div>

        </div>
      </aside>

      <main className="lado-form">
        <section className="cartao">

          <div className="cartao-titulo">
            <h1>Entrar</h1>
            <p>Acesso restrito à administração do condomínio.</p>
          </div>

          <label className="campo">
            <span className="campo-rotulo">E-mail</span>

            <input
              id="email"
              className="campo-input"
              type="email"
              placeholder="voce@exemplo.com"
              autoComplete="username"
              value={email}
              onChange={(e) => alterarEmail(e.target.value)}
            />
          </label>

          <div className="campo">
            <div className="campo-linha">
              <label htmlFor="senha" className="campo-rotulo">
                Senha
              </label>

              <a href="#esqueci" className="link-esqueci">
                Esqueci minha senha
              </a>
            </div>

            <input
              id="senha"
              className="campo-input"
              type="password"
              placeholder="Digite sua senha"
              autoComplete="current-password"
              value={senha}
              onChange={(e) => alterarSenha(e.target.value)}
            />
          </div>

          <label className="manter">
            <input
              type="checkbox"
              checked={manterConectado}
              onChange={(e) => setManterConectado(e.target.checked)}
            />
            Manter conectado
          </label>

          <button
            id="btn-entrar"
            className="btn-entrar"
            type="button"
            onClick={redirecionar}
          >
            Entrar
          </button>

          {avisoVisivel && (
            <div className="aviso" role="status">
              Login simulado: o e-mail foi enviado ao console.
            </div>
          )}

          <div className="rodape-cartao">
            Primeiro acesso? Fale com a administração do condomínio.
          </div>

        </section>
      </main>

    </div>
  );
}

export default Login;
