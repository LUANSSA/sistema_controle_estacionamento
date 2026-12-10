// Itens do menu de navegação. Usado pelo Sidebar (links) e pelo Header (título da seção).
// Para criar uma nova tela no menu, basta adicionar um item aqui.
export const itensMenu = [
  {
    rotulo: 'Reservar Vaga',
    rota: '/reservas',
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  },
  {
    rotulo: 'Lista de reservas',
    rota: '/reservas-listagem',
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  },
  {
    rotulo: 'Vagas',
    rota: '/vagas',
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9 7v10M9 7h3a3 3 0 0 1 0 6H9" />
      </>
    ),
  },
  {
    rotulo: 'Veículos',
    rota: '/veiculos',
    icone: (
      <>
        <path d="M5 17h14l1-6-2-5H6l-2 5 1 6Z" />
        <path d="M4 11h16M7 17v2M17 17v2" />
        <circle cx="7.5" cy="14" r="1" />
        <circle cx="16.5" cy="14" r="1" />
      </>
    ),
  },
  {
    rotulo: 'Residências',
    rota: '/residencias',
    icone: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-7h6v7" />
      </>
    ),
  },
  {
    rotulo: 'Minha Conta',
    rota: '/minha-conta',
    icone: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  },
]

// Telas que não aparecem no menu, mas precisam de título no cabeçalho
export const titulosExtras = {
  '/vagas/nova': 'Cadastrar vaga',
}

// Devolve o título da tela para uma rota
export function tituloDaRota(caminho) {
  if (titulosExtras[caminho]) return titulosExtras[caminho]
  const item = itensMenu.find((i) => i.rota === caminho)
  return item ? item.rotulo : ''
}
