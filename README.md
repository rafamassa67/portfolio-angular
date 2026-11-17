# Portfólio

Repositório com três partes: API em Node.js/Express, aplicação Angular e aplicação React (Vite).

## API Node.js

### Requisitos

- Node.js e npm instalados.
- MySQL/MariaDB em execução.
- Banco `dwii_db` criado com as tabelas de `sql/setup.sql` e `sql/usuarios.sql`.

### Preparar o banco

Na raiz do repositório, execute os scripts usando um usuário com permissão para criar banco e usuário:

```bash
mysql -u root -p < sql/setup.sql
mysql -u root -p dwii_db < sql/usuarios.sql
```

A conexão da API está em `api-node/db.js`. Confira e ajuste host/socket, usuário, senha e nome do banco para o seu ambiente antes de iniciar.

### Instalar e iniciar a API

```bash
cd api-node
npm install
node server.js
```

A API ficará disponível em `http://localhost:3000`.

### Criar usuário administrador

Em outro terminal, dentro de `api-node/`, execute:

```bash
node criar-usuario.js admin@exemplo.com SUA_SENHA
```

O script grava somente o hash gerado por `bcryptjs` na coluna `senha_hash`.

### Rotas e testes com curl

Os exemplos abaixo usam um projeto publicado de exemplo com ID `1`. Os valores de resposta são exemplos; os dados reais dependem do conteúdo do seu banco.

**Verificar se a API está no ar**

```bash
curl -i http://localhost:3000/
```

Resposta esperada:

```http
HTTP/1.1 200 OK

API do Portifolio em Node: no ar
```

**Fazer login e receber o token**

```bash
curl -i -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@exemplo.com","senha":"SUA_SENHA"}'
```

Resposta esperada (o token será gerado a cada login):

```json
{"token":"<token-jwt>"}
```

Guarde o token retornado para as operações protegidas.

**Listar projetos publicados**

```bash
curl -i http://localhost:3000/api/projetos
```

Resposta de exemplo:

```json
[
  {
    "id": 1,
    "nome": "Portfolio Pessoal",
    "descricao": "Site de portfolio responsivo",
    "tecnologias": "PHP, MariaDB, CSS, Git",
    "link_github": "https://github.com/usuario/portfolio",
    "ano": 2026
  }
]
```

**Buscar um projeto pelo ID**

```bash
curl -i http://localhost:3000/api/projetos/1
```

Resposta de exemplo:

```json
{
  "id": 1,
  "nome": "Portfolio Pessoal",
  "descricao": "Site de portfolio responsivo",
  "tecnologias": "PHP, MariaDB, CSS, Git",
  "link_github": "https://github.com/usuario/portfolio",
  "ano": 2026
}
```

Se o ID não existir ou o projeto não estiver publicado, a API retorna `404`:

```json
{"erro":"Projeto nao encontrado"}
```

**Criar projeto (requer token)**

```bash
curl -i -X POST http://localhost:3000/api/projetos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_JWT" \
  -d '{"nome":"Meu projeto","descricao":"Projeto de exemplo","tecnologias":"Node.js, MySQL","link_github":"https://github.com/usuario/projeto","ano":2026}'
```

Resposta (`201 Created`):

```json
{"id":7}
```

**Atualizar projeto (requer token)**

```bash
curl -i -X PUT http://localhost:3000/api/projetos/7 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_JWT" \
  -d '{"nome":"Meu projeto atualizado","descricao":"Descrição atualizada","tecnologias":"Node.js, MySQL","link_github":"https://github.com/usuario/projeto","ano":2026}'
```

Resposta (`200 OK`):

```json
{"mensagem":"Projeto updated"}
```

**Excluir projeto (requer token)**

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/7 \
  -H "Authorization: Bearer SEU_TOKEN_JWT"
```

Resposta: `204 No Content` (sem corpo).

Sem token, as rotas protegidas retornam `401`:

```json
{"erro":"Token ausente"}
```

## Aplicação React

```bash
cd portfolio-react
npm install
npm run dev
```

O Vite inicia o servidor de desenvolvimento, normalmente em `http://localhost:5173`.

## Aplicação Angular

```bash
cd portfolio-angular
npm install
npm start
```

O Angular CLI informa no terminal o endereço local em que a aplicação foi iniciada.
