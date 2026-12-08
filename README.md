# Portfólio Angular

## 📖 Descrição do Projeto

Este projeto consiste em um portfólio pessoal desenvolvido com React, integrado a uma API própria em Node.js e Express, utilizando MariaDB como banco de dados.

A aplicação permite visualizar projetos e tecnologias cadastrados, além de acessar uma área administrativa protegida por autenticação JWT, na qual é possível cadastrar, editar e excluir projetos.

O frontend utiliza componentes reutilizáveis, propriedades, estados, React Router e requisições HTTP com Fetch API.

---

## 🛠️ Tecnologias Utilizadas

### Node.js

O Node.js permite executar JavaScript fora do navegador, sendo responsável por executar as ferramentas utilizadas durante o desenvolvimento Angular.

Pode ser entendido como o **motor** do projeto, responsável por executar os comandos necessários para criar, compilar e servir a aplicação.

### npm (Node Package Manager)

O npm acompanha a instalação do Node.js e funciona como um **gerenciador de pacotes**. Ele é responsável por instalar e organizar todas as dependências utilizadas pelo projeto.

Exemplos de uso:

```bash
npm install
npm install -g @angular/cli
```

O parâmetro `-g` instala uma ferramenta globalmente no sistema operacional, permitindo seu uso em qualquer diretório.

### Angular CLI

O Angular CLI (Command Line Interface) é a ferramenta oficial utilizada para criar e administrar projetos Angular.

Principais comandos utilizados:

```bash
ng new portfolioAngular
```

Cria um novo projeto Angular já configurado.

```bash
ng serve
```

Inicia o servidor de desenvolvimento da aplicação.

---

## 🎨 Angular Material

O projeto utiliza o Angular Material, biblioteca oficial baseada no Material Design do Google.

Instalação:

```bash
ng add @angular/material
```

Essa biblioteca disponibiliza componentes visuais prontos, como:

- Botões
- Menus
- Barras de navegação
- Cards
- Campos de formulário

Todos já configurados seguindo padrões de acessibilidade e design modernos.

---

## 🧩 Estrutura de Componentes

A unidade básica de construção de uma aplicação Angular é o **componente**.

Exemplo:

### `app.ts`

Responsável pela lógica da aplicação.

### `app.html`

Responsável pela interface exibida ao usuário.

A comunicação entre lógica e interface ocorre por meio da **interpolação**:

```html
{{ title() }}
```

Neste projeto, `title` é um **signal**, recurso moderno do Angular utilizado para armazenar valores reativos.

---

## 🌐 Funcionamento do `ng serve`

Ao executar:

```bash
ng serve
```

o Angular:

1. Compila o projeto.
2. Inicia um servidor local de desenvolvimento.
3. Monitora alterações nos arquivos.
4. Atualiza automaticamente o navegador (Live Reload).

Por padrão, a aplicação fica disponível em:

```text
http://localhost:4200
```

---

## 🔌 Port Forwarding no Codespaces

Como o desenvolvimento foi realizado utilizando GitHub Codespaces, a aplicação não roda diretamente no computador do usuário, mas em um servidor remoto.

O recurso de **Port Forwarding** cria uma conexão segura entre a porta do servidor remoto e o navegador local, permitindo visualizar a aplicação normalmente.

---

## 📦 Dependências e `node_modules`

A pasta `node_modules` contém todas as bibliotecas utilizadas pelo projeto.

Ela não é enviada ao GitHub porque:

- Possui milhares de arquivos.
- Pode ocupar centenas de megabytes.
- Pode ser recriada automaticamente.

Para reinstalar as dependências basta executar:

```bash
npm install
```

O npm utiliza o arquivo `package.json` como referência para baixar todas as bibliotecas necessárias.

---

## 🚫 Arquivos Ignorados pelo Git

O arquivo `.gitignore` impede que arquivos desnecessários sejam enviados ao repositório, incluindo:

```text
node_modules/
dist/
.angular/
```

Isso mantém o repositório mais leve e organizado.

---

## 📂 Estrutura do Repositório

O projeto está organizado seguindo a estrutura padrão do Angular, onde os componentes ficam dentro da pasta `src/app`.

```text
portfolioAngular/
├── .angular/
├── .vscode/
├── node_modules/
├── public/
├── src/
│   ├── app/
│   │   ├── contato/
│   │   ├── home/
│   │   ├── projetos/
│   │   ├── sobre/
│   │   ├── app.config.ts
│   │   ├── app.css
│   │   ├── app.html
│   │   ├── app.routes.ts
│   │   ├── app.spec.ts
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   ├── material-theme.scss
│   └── styles.css
├── .editorconfig
├── .gitignore
├── .prettierrc
├── angular.json
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```

Cada pasta dentro de `app` representa um componente da aplicação:

- **`home/`** → página inicial;
- **`sobre/`** → informações pessoais e trajetória acadêmica;
- **`projetos/`** → projetos desenvolvidos;
- **`contato/`** → formas de contato.

Essa divisão facilita a manutenção e reutilização dos componentes, seguindo a arquitetura baseada em componentes proposta pelo Angular.

---

## 🧭 Roteamento e Navegação

A navegação entre as páginas é realizada por meio do Angular Router, configurado no arquivo:

```text
src/app/app.routes.ts
```

As rotas permitem que a aplicação funcione como uma **SPA (Single Page Application)**, atualizando apenas os componentes necessários sem recarregar toda a página.

Exemplo de configuração:

```ts
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'projetos', component: ProjetosComponent },
  { path: 'contato', component: ContatoComponent }
];
```

A navegação é feita utilizando a diretiva `routerLink`:

```html
<a routerLink="/">Home</a>
<a routerLink="/sobre">Sobre</a>
<a routerLink="/projetos">Projetos</a>
<a routerLink="/contato">Contato</a>
```

---

## ✅ Utilização do `routerLinkActive`

Além do `routerLink`, o projeto utiliza a diretiva `routerLinkActive`, responsável por identificar qual rota está atualmente ativa e aplicar uma classe CSS automaticamente.

Exemplo:

```html
<a routerLink="/" routerLinkActive="ativo">Home</a>
<a routerLink="/sobre" routerLinkActive="ativo">Sobre</a>
<a routerLink="/projetos" routerLinkActive="ativo">Projetos</a>
<a routerLink="/contato" routerLinkActive="ativo">Contato</a>
```

Quando uma página é acessada, a classe `ativo` é adicionada ao link correspondente.

Exemplo de estilização:

```css
.ativo {
  color: #1976d2;
  font-weight: bold;
}
```

Dessa forma, o usuário consegue visualizar facilmente em qual seção da aplicação se encontra, melhorando a experiência de navegação e tornando a interface mais intuitiva.

---

# 🔌 API em Node.js

## Aula 21: API em Node

Uma segunda versão da API, em JavaScript, na pasta `api-node/`. O contrato de `GET /api/projetos` é o mesmo do `api/projetos.php`.

Para iniciar a API, entre na pasta `api-node/`:

```bash
cd api-node
```

Instale as dependências:

```bash
npm install
```

Depois, ainda dentro da pasta `api-node/`, inicie o servidor:

```bash
node server.js
```

A API sobe em:

```text
http://localhost:3000
```

> **Importante:** o comando `node server.js` deve ser executado dentro da pasta `api-node/`.

Os testes com `curl` são executados na **raiz do repositório**, ou seja, fora da pasta `api-node/`.

Na raiz do repositório, teste com:

```bash
curl -i http://localhost:3000/api/projetos
```

---

## Aula 22: a API lê do banco

Antes de subir a API, o MariaDB precisa estar de pé:

```bash
sudo service mariadb start
```

Depois, entre na pasta `api-node/` e inicie a API:

```bash
cd api-node
node server.js
```

Com a API em funcionamento, volte para a **raiz do repositório** para executar os testes com `curl`.

Rotas que leem do `dwii_db`:

```bash
curl -i http://localhost:3000/api/projetos
```

```bash
curl -i http://localhost:3000/api/projetos/5
```

```bash
curl -i http://localhost:3000/api/tecnologias
```

---

## Aula 23: a API cria, altera e apaga

A API em uso é a de `api-node/`. Os arquivos `api/*.php` e `conexao.php` ficam no repositório como histórico do 2º trimestre.

A API deve estar sendo executada dentro da pasta `api-node/`:

```bash
cd api-node
node server.js
```

Os comandos de teste abaixo devem ser executados na **raiz do repositório**.

### Criar um projeto

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto de teste 2","ano":2026}'
```

### Alterar um projeto

```bash
curl -i -X PUT http://localhost:3000/api/projetos/7 \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto de Teste (editado)","ano":2026}'
```

### Apagar um projeto

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/7
```

---

## Aula 24: a tranca

Quem escreve precisa de um token. Antes do primeiro uso, crie a tabela e o dono:

```bash
sudo mariadb dwii_db < sql/usuarios.sql
```

O comando abaixo deve ser executado dentro da pasta `api-node/`:

```bash
cd api-node
npm install
node criar-usuario.js rafael@gmail.com <senha>
```

Depois, inicie a API:

```bash
node server.js
```

Com a API em funcionamento, os comandos de login e os testes das rotas devem ser executados na **raiz do repositório**.

### Login correto

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@gmail.com","senha":"<senha>"}'
```

**Resposta:**

```text
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 188
ETag: W/"bc-reh8UI6nf1Juoni7WLbFBqASKy8"
Date: Sun, 25 Oct 2026 19:55:38 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"token":"<token gerado no login>"}
```

### Login com senha incorreta

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@gmail.com","senha":"<senha>"}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 62
ETag: W/"3e-7ig1MRwHlLP9az3HUIFuFrCIvuA"
Date: Sun, 25 Oct 2026 19:56:15 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"erro":"Email ou senha inválidos. Confira suas credenciais"}
```

### Login com email inexistente

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"ninguem@portfolio.dev","senha":"<senha>"}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 62
ETag: W/"3e-7ig1MRwHlLP9az3HUIFuFrCIvuA"
Date: Sun, 25 Oct 2026 19:56:15 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"erro":"Email ou senha inválidos. Confira suas credenciais"}
```

### Login sem senha

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@gmail.com"}'
```

**Resposta:**

```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 32
ETag: W/"20-sqCMSDh77HwmN9gNyVfEQ10XtLs"
Date: Sun, 25 Oct 2026 20:00:54 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"erro":"Informe email e senha"}
```

O login retorna um token JWT. Esse token deve ser utilizado nas requisições que alteram os projetos.

### Criar um projeto

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto com tranca","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 201 Created
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 8

{"id":8}
```

### O mesmo POST sem o token

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Content-Type: application/json" \
-d '{"nome":"Qualquer um cria","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 24

{"erro":"Acesso não autorizado. Token de autenticação nao informado."}
```

### O mesmo POST com o token com o último caractere trocado

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Authorization: Bearer ${TOKEN%?}x" \
-H "Content-Type: application/json" \
-d '{"nome":"Qualquer um cria","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 37

{"erro":"Token invalido ou expirado. Acesso nao autorizado"}
```

### Testes GET 

**1. Login — gerar o token de autenticação**

```bash
curl -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@gmail.com","senha":"<senha>"}'
```

```json
{"token":"SEU_TOKEN"}
```

Depois de receber o token, salve-o na variável:

```bash
export TOKEN="COLE_AQUI_O_TOKEN"
```

Para visualizar o token:

```bash
echo "$TOKEN"
```

Resposta: 

A saída será o token gerado no login, exibido como texto.

**2. GET `/api/projetos/todos` — com token**

Retorna todos os projetos cadastrados, inclusive os não publicados.

```bash
curl http://localhost:3000/api/projetos/todos \
-H "Authorization: Bearer $TOKEN"
```

Resposta:

```json
[{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https://github.com/usuario/portfolio","status":"publicado","ano":2026},{"id":5,"nome":"API de Clima","descricao":"Microsservico que consome uma API publica e devolve a previsao em JSON.","tecnologias":"PHP, REST","link_github":"https://github.com/usuario/clima","status":"publicado","ano":2026},{"id":6,"nome":"Jogo da Velha (em construcao)","descricao":"Jogo da velha local - ainda em desenvolvimento.","tecnologias":"JavaScript, HTML","link_github":null,"status":"rascunho","ano":2026},{"id":12,"nome":"aaaaaaaaaaaaaaaa","descricao":"aaaaaaaaaaaaaa","tecnologias":"aaaaaaaaaaaaaa","link_github":"aaaaaaaaaaaaaaaa","status":"publicado","ano":2026},{"id":14,"nome":"Projeto de teste 2","descricao":"","tecnologias":"","link_github":"","status":"publicado","ano":2026},{"id":3,"nome":"App de Tarefas","descricao":"Lista de tarefas com categorias, prazos e filtro por status.","tecnologias":"JavaScript, HTML, CSS","link_github":"https://github.com/usuario/tarefas","status":"publicado","ano":2025},{"id":4,"nome":"Loja Virtual (prototipo)","descricao":"Catalogo de produtos com carrinho e checkout simulado.","tecnologias":"PHP, MariaDB, JavaScript","link_github":"https://github.com/usuario/loja","status":"publicado","ano":2024}]
```

**3. GET `/api/projetos/:id` — projeto por ID**

Retorna os dados de um projeto publicado pelo seu ID.

```bash
curl http://localhost:3000/api/projetos/1
```

Resposta:

```json
{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https://github.com/usuario/portfolio","ano":2026}
```

**4. GET `/api/projetos/todos` — sem token**

Verifica se a rota bloqueia acessos sem autenticação.

```bash
curl http://localhost:3000/api/projetos/todos
```

Resposta:

```json
{
  "erro": "Acesso não autorizado. Token de autenticação nao informado."
}
```

### Alterar um projeto

```bash
curl -i -X PUT http://localhost:3000/api/projetos/17 \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto com tranca (editado)","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 200 OK
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 33

{"mensagem":"Projeto atualizado"}
```

### Mesmo comando sem o token

```bash
curl -i -X PUT http://localhost:3000/api/projetos/17 \
-H "Content-Type: application/json" \
-d '{"nome":"Qualquer um edita","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 24

{"erro":"Acesso não autorizado. Token de autenticação nao informado."}
```

### Apagar um projeto

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/8 \
-H "Authorization: Bearer $TOKEN"
```

**Resposta:**

```text
HTTP/1.1 204 No Content
X-Powered-By: Express
Access-Control-Allow-Origin: *
Date: Sun, 25 Oct 2026 20:15:58 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```

### Mesmo comando sem TOKEN

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/17 \
-H "Authorization"
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 74
ETag: W/"4a-nCyrS9xXSYZCWypg9v2GKs5WW+I"
Date: Sun, 25 Oct 2026 20:17:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"erro":"Acesso não autorizado. Token de autenticação nao informado. "}
```

### ID que não existe

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/08 \
-H "Authorization: Bearer $TOKEN"
```

**Resposta:**

```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 33
ETag: W/"21-KzJbE6j+laabV/sOTO7Xtcjmk8c"
Date: Sun, 25 Oct 2026 20:18:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"erro":"Projeto nao encontrado"}
```

---

### Aula 25: o Portfolio em React

O front novo nasce em `portfolio-rect/` (Vite + React), ao lado do Angular. Para rodar:

```bash
cd portfolio-react
```
```bash
npm install
```
```bash
npm run dev
```

```text
A tela abre na porta 5173. Por enquanto os projetos sao fixos no `src/App.jsx`; a Aula 27 os traz da API.
```

## Como executar o projeto

Para executar a aplicação, é necessário iniciar três programas: MariaDB, API Node.js e frontend React.

### 1. MariaDB — Banco de dados

Na raiz do repositório:

```bash
sudo service mariadb start
```

Caso a tabela de usuários ainda não exista:

```bash
sudo mariadb dwii_db < sql/usuarios.sql
```

### 2. API — Node.js

Em um terminal:

```bash
cd api-node
npm install
node server.js
```

A API será executada na porta 3000.

Para criar um usuário administrativo, utilize:

```bash
node criar-usuario.js seu-email sua-senha
```

### 3. Frontend — React

Em outro terminal, na raiz do repositório:

```bash
cd portfolio-react
npm install
npm run dev
```

O frontend será disponibilizado na porta 5173.

### Configuração da API

O endereço da API é centralizado no arquivo `portfolio-react/src/api.js`.

É necessário configurar esse endereço conforme o ambiente utilizado, especialmente no GitHub Codespaces, onde a porta 3000 precisa estar encaminhada e acessível ao frontend.

### Aula 26: estado, lista e formulario

Os projetos sairam do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com `map`.

O formulario de contato (`src/Contato.jsx`) guarda o que a pessoa digita no estado, com `useState`.

Ele ainda nao envia nada: avisa e limpa os campos. O envio de verdade chega com a API.


### Aula 27: os projetos vêm da API

O front busca os projetos e o catalogo na API em Node, com `fetch` dentro de um `useEffect`.
O endereço da API fica em `src/api.js`. O arquivo `src/projetos.js` saiu: os dados moram no banco.

Para a tela mostrar os dados, a API precisa estar de pé, com a porta 3000 em Public:

```bash
sudo service mariadb start
cd api-node
node server.js
```

### Aula 28: rotas, login e cadastro

O front tem dois enderecos: `/` (o Portfolio) e `/gestao` (a area de gestao). Quem troca a tela e o React Router.
Na gestao, o login pede o token para a API (`POST /api/login`), guarda no navegador e manda no cabecalho
`Authorization` quando cadastra um projeto (`POST /api/projetos`).

Para entrar, o usuario precisa existir no banco (Aula 24):

    cd api-node
    node criar-usuario.js email senha

---

### Como rodar o projeto do zero (na ordem)

1. **Banco de dados:** inicie o MariaDB (`sudo service mariadb start`) e garanta que o banco `dwii_db` e as tabelas estejam criados.
2. **Criar usuário de login:** na pasta `api-node/`, rode `node criar-usuario.js seu-email@exemplo.com sua-senha` para cadastrar quem pode acessar a gestão.
3. **Subir a API:** ainda em `api-node/`, instale as dependências e inicie o servidor:
   ```bash
   npm install
   node server.js
   ```
4. **Liberar a porta 3000:** na aba *Ports* do Codespace, mude a visibilidade da porta `3000` para **Public**.
5. **Configurar o endereço no front:** abra `portfolio-react/src/api.js` e cole a URL pública da porta `3000` (sem `/` no final).
6. **Subir o front-end:** em outro terminal, entre na pasta do React e inicie a aplicação:
   ```bash
   cd portfolio-react
   npm install
   npm run dev
   ```

---

### Endereços do front-end

* **`/`**: página pública do portfólio, que lista os projetos do banco, o catálogo de tecnologias e a área de contato.
* **`/gestao`**: área administrativa com login; após entrar, permite cadastrar, editar e excluir projetos.
* **`*`**: página de erro 404 (*Página não encontrada*) exibida para qualquer endereço inexistente, com link de volta para `/`.

---

### Tabela: Tela × Pedido à API × Precisa de token

| Tela / Ação | Pedido à API | Precisa de token? |
| :--- | :--- | :---: |
| Início — Listar projetos | `GET /api/projetos` | Não |
| Início — Listar catálogo | `GET /api/tecnologias` | Não |
| Gestão — Fazer login | `POST /api/login` | Não |
| Gestão — Cadastrar projeto | `POST /api/projetos` | Sim |
| Gestão — Editar projeto | `PUT /api/projetos/:id` | Sim |
| Gestão — Excluir projeto | `DELETE /api/projetos/:id` | Sim |

---

### O que este front ainda não faz

1. **Não gerencia o catálogo de tecnologias pela interface:** a lista de tecnologias é apenas exibida na página inicial, sem formulário de cadastro ou exclusão no painel.
2. **Não verifica a validade do token ao abrir a página:** se o token armazenado no `localStorage` já estiver expirado, a tela de gestão abre inicialmente e só redireciona para o login quando uma ação de escrita recebe status `401` da API.

---

### Por que esconder a tela de gestão não protege os dados

Esconder rotas ou botões no React não protege os dados porque todo o código do front-end roda no navegador do usuário e qualquer pessoa pode fazer requisições diretas à API via terminal ou Postman. Quem realmente protege os dados é a **API no back-end**, que valida o token JWT no cabeçalho `Authorization` antes de permitir qualquer alteração no banco.

---

*Uso de IA: utilizei inteligência artificial como apoio para implementar a edição de projetos (`PUT`), o tratamento de token expirado (`401`) e a estruturação das seções deste README.*

---

### Aula 29: o Portfolio publicado

Site: https://rafamassa67.github.io/portfolio-angular/

O front publicado mora no GitHub Pages, que serve a pasta `docs/` deste repositorio. A API e o banco continuam no Codespace: com o Codespace desligado, o site abre e avisa que nao conseguiu carregar os projetos.

Para publicar de novo depois de mudar o front:

    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push

Antes de mostrar o site para alguem: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public (ela volta para Private quando o Codespace reinicia).
