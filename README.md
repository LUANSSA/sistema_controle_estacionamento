# Sistema de Controle de Estacionamento

Aplicação web para um condomínio reservar vagas de estacionamento e consultar, editar e remover as reservas cadastradas. Feita com React, sem back-end: os dados ficam salvos no `localStorage` do navegador.

## Funcionalidades

- Reservar uma vaga (placa, proprietário, apartamento, bloco, modelo, cor e vaga), com validação dos campos
- Listar as reservas cadastradas
- Editar e remover reservas
- Mostrar apenas as vagas livres na hora de reservar

## Tecnologias

- [React](https://react.dev/) com [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- HTML, CSS e JavaScript
- `localStorage` para guardar os dados

## O que instalar

| Ferramenta | Versão | Para que serve |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | LTS recente (20.19 ou superior) | Executar o projeto (o npm já vem junto) |
| [Git](https://git-scm.com/) | qualquer | Clonar o repositório |

Para conferir se estão instaladas:

```bash
node -v
npm -v
git --version
```

## Como iniciar a aplicação

```bash
# 1. Clone o repositório
git clone https://github.com/LUANSSA/sistema_controle_estacionamento.git

# 2. Entre na pasta do projeto
cd sistema_controle_estacionamento

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois abra no navegador o endereço que aparecer no terminal, normalmente [http://localhost:5173](http://localhost:5173). O navegador não abre sozinho. Para parar o servidor, use `Ctrl + C`.

## Comandos úteis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Mostra uma prévia da versão de produção |
| `npm run lint` | Verifica o código com o ESLint |

## Estrutura do projeto

```
src/
├── components/   # peças reutilizáveis (ex.: modal de confirmação)
├── data/         # dados fixos das vagas
├── layouts/      # estrutura comum das telas (menu, cabeçalho e rodapé)
├── pages/        # uma pasta por tela (reserva, lista de vagas, ...)
├── services/     # acesso aos dados (CRUD no localStorage)
├── styles/       # estilos globais
├── App.jsx       # rotas da aplicação
└── main.jsx      # ponto de entrada
```

A versão original do projeto, feita só com HTML, CSS e JavaScript, está na pasta `sem_react`.

## Observações

- Os dados ficam salvos no navegador em uso. Se limpar os dados do site ou abrir em outro navegador, as reservas não aparecem.
- Se a tela ficar em branco, abra o console do navegador (`F12`) para ver a mensagem de erro.
- Se aparecer erro de módulo não encontrado, rode `npm install` novamente.
