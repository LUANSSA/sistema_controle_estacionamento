import { NavLink, Outlet, useLocation } from 'react-router-dom'
import './MainLayout.css'
import { itensMenu } from './menuItens'

// Telas que não aparecem no menu, mas precisam de título no cabeçalho
const titulosExtras = {
  '/vagas/nova': 'Cadastrar vaga',
}

function tituloDaRota(caminho) {
  if (titulosExtras[caminho]) return titulosExtras[caminho]
  const item = itensMenu.find((i) => i.rota === caminho)
  return item ? item.rotulo : ''
}

export default function MainLayout() {
  const { pathname } = useLocation()
  const titulo = tituloDaRota(pathname)
  const agora = new Date()

  return (
    <div className="app">
      {/* Menu lateral */}
      <aside className="sidebar">
        <header className="cabecalho">
          <div className="brand">
            <div className="brand-logo">P</div>

            <div className="brand-text">
              <div className="brand-name">Residencial Aurora</div>
              <div className="brand-sub">Estacionamento</div>
            </div>
          </div>
        </header>

        <nav className="menu" aria-label="Menu principal">
          {itensMenu.map((item) => (
            <NavLink
              key={item.rota}
              to={item.rota}
              className={({ isActive }) =>
                isActive ? 'menu-link menu-link--ativo' : 'menu-link'
              }
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icone}
              </svg>

              {item.rotulo}
            </NavLink>
          ))}
        </nav>

        <div className="user">
          <div className="user-info">
            <div className="user-avatar">AD</div>
            <div className="user-nome">Administração</div>
          </div>

          <NavLink to="/" className="user-sair">
            Sair
          </NavLink>
        </div>
      </aside>

      {/* Área principal */}
      <div className="area-principal">
        <main className="conteudo">
          <Outlet />
        </main>

        {/* Rodapé */}
        <footer className="rodape">
          <span>© {agora.getFullYear()} Residencial Aurora</span>
          <span>Sistema de controle de estacionamento</span>
        </footer>
      </div>
    </div>
  )
}
