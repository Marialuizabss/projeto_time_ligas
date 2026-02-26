# Sistema CRUD - Times de Futebol e Ligas

Sistema CRUD completo desenvolvido com Node.js, Express, EJS e MySQL para gerenciamento de times de futebol e suas ligas.

## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **EJS** - Template engine
- **MySQL** - Banco de dados relacional
- **Bootstrap 5** - Framework CSS

## Estrutura do Projeto

```
/
├── config/
│   └── database.js          # Configuração do MySQL
├── controllers/
│   ├── ligaController.js    # Lógica de negócio das Ligas
│   └── timeController.js    # Lógica de negócio dos Times
├── models/
│   ├── Liga.js              # Acesso ao banco - Ligas
│   └── Time.js              # Acesso ao banco - Times
├── routes/
│   ├── ligaRoutes.js        # Rotas das Ligas
│   └── timeRoutes.js        # Rotas dos Times
├── views/
│   ├── partials/            # Componentes reutilizáveis
│   ├── ligas/               # Views das Ligas
│   └── times/               # Views dos Times
├── middleware/
│   └── messages.js          # Middleware para mensagens flash
├── public/
│   └── css/
│       └── style.css        # Estilos customizados
├── database/
│   └── schema.sql           # Script de criação do banco
└── server.js                # Arquivo principal
```

## Instalação

1. Clone o repositório ou baixe os arquivos

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env` com suas credenciais do MySQL:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=times_ligas_db
DB_PORT=3306
PORT=3000
```

4. Execute o script SQL para criar o banco de dados:
```bash
mysql -u root -p < database/schema.sql
```

5. Inicie o servidor:
```bash
npm start
```

Ou com nodemon (desenvolvimento):
```bash
npm run dev
```

6. Acesse no navegador:
```
http://localhost:3000
```

## Funcionalidades

### CRUD de Ligas
- ✅ Listar todas as ligas
- ✅ Criar nova liga
- ✅ Editar liga existente
- ✅ Excluir liga (com validação: não permite excluir se houver times associados)

### CRUD de Times
- ✅ Listar todos os times (com nome da liga)
- ✅ Criar novo time (com seleção de liga)
- ✅ Editar time existente
- ✅ Excluir time

### Feedback Visual
- ✅ Mensagens de sucesso (verde)
- ✅ Mensagens de erro (vermelho)
- ✅ Mensagens de informação (azul)

## Modelo de Dados

### Tabela: ligas
- `id` - Chave primária
- `nome` - Nome da liga
- `pais` - País da liga
- `ano_criacao` - Ano de criação
- `created_at` - Data de criação
- `updated_at` - Data de atualização

### Tabela: times
- `id` - Chave primária
- `nome` - Nome do time
- `cidade` - Cidade do time
- `ano_fundacao` - Ano de fundação
- `liga_id` - Chave estrangeira para ligas
- `created_at` - Data de criação
- `updated_at` - Data de atualização

## Rotas

### Ligas
- `GET /ligas` - Lista todas as ligas
- `GET /ligas/create` - Formulário de criação
- `POST /ligas` - Cria nova liga
- `GET /ligas/:id/edit` - Formulário de edição
- `PUT /ligas/:id` - Atualiza liga
- `DELETE /ligas/:id` - Exclui liga

### Times
- `GET /times` - Lista todos os times
- `GET /times/create` - Formulário de criação
- `POST /times` - Cria novo time
- `GET /times/:id/edit` - Formulário de edição
- `PUT /times/:id` - Atualiza time
- `DELETE /times/:id` - Exclui time

## Arquitetura

O sistema segue uma arquitetura em camadas:

1. **Routes** - Define as rotas da aplicação
2. **Controllers** - Contém a lógica de negócio
3. **Models** - Acesso ao banco de dados
4. **Views** - Templates EJS para renderização
5. **Middleware** - Processamento de requisições (mensagens flash)

## Desenvolvido por

Sistema desenvolvido como projeto acadêmico utilizando as tecnologias estudadas na disciplina.

