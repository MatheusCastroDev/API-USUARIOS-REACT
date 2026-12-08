# Cadastro de Usuários

Aplicação web para cadastrar, listar e excluir usuários. O front-end é feito em React com Vite e se comunica com uma API REST própria. A interface é responsiva e usa um tema escuro em preto e azul.

**Demo:** https://SEU-PROJETO.vercel.app

## Funcionalidades

- Cadastro de usuários com nome, idade e e-mail
- Listagem dos usuários cadastrados em cards
- Exclusão de usuários pelo ícone de lixeira
- Layout responsivo para celular, tablet e desktop

## Tecnologias

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Axios](https://axios-http.com/) para as requisições HTTP
- CSS puro, com variáveis, `clamp()` e media queries
- Back-end: Node.js, Express e MongoDB (repositório separado)

## Estrutura do projeto

```
src/
├── assets/
│   └── lixeira.svg        # Ícone de exclusão
├── pages/
│   └── Home/
│       ├── index.jsx      # Página principal (formulário e lista)
│       └── style.css      # Estilos da página
├── services/
│   └── api.js             # Configuração do Axios
├── index.css
└── main.jsx
```

## Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- Back-end da aplicação rodando (por padrão em `http://localhost:3000`)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/Cadastro-Usuarios.git
cd Cadastro-Usuarios
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Variáveis de ambiente

O endereço da API é lido da variável `VITE_API_URL`. Se ela não existir, a aplicação usa `http://localhost:3000`.

Para apontar para outro servidor, crie um arquivo `.env.production` na raiz do projeto:

```
VITE_API_URL=https://URL-DO-SEU-BACKEND
```

O Vite grava esse valor no momento do build, então é preciso gerar o build de novo depois de alterá-lo.

## API esperada

O front-end usa estas rotas do back-end:

| Método | Rota            | Descrição                |
| ------ | --------------- | ------------------------ |
| GET    | `/usuarios`     | Lista todos os usuários  |
| POST   | `/usuarios`     | Cria um usuário          |
| DELETE | `/usuarios/:id` | Exclui um usuário pelo id |

Exemplo de corpo do `POST /usuarios`:

```json
{
  "nome": "Maria",
  "idade": 30,
  "email": "maria@email.com"
}
```

O identificador de cada usuário é o campo `_id`, criado automaticamente pelo MongoDB.

## Scripts disponíveis

| Comando           | O que faz                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento     |
| `npm run build`   | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Visualiza localmente o build de produção |

## Deploy

O front-end é publicado na [Vercel](https://vercel.com/), conectada a este repositório. A cada `git push` na branch `main`, uma nova versão é publicada automaticamente.

Para que a aplicação funcione online, o back-end precisa estar hospedado e liberar o endereço do front-end no CORS.

## Autor

Feito por **SEU NOME**.

- GitHub: [@SEU-USUARIO](https://github.com/SEU-USUARIO)