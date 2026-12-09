# Portfólio Pessoal (React + Node.js)

## 📖 Descrição do Projeto

Este projeto consiste em um portfólio pessoal desenvolvido com React, integrado a uma API própria em Node.js e Express, utilizando MariaDB como banco de dados.

A aplicação permite visualizar projetos e tecnologias cadastrados, além de acessar uma área administrativa protegida por autenticação JWT, na qual é possível cadastrar, editar e excluir projetos.

O frontend utiliza componentes reutilizáveis, propriedades, estados, React Router e requisições HTTP com Fetch API.

---

## 🏗️ Arquitetura atual

| Camada | Pasta | Tecnologia |
| :--- | :--- | :--- |
| Front-end | `portfolio-react/` | React + Vite + React Router, publicado no GitHub Pages (`docs/`) |
| API | `api-node/` | Node.js + Express, autenticação com JWT e `bcryptjs` |
| Banco de dados | `sql/` | MariaDB (`setup.sql` e `usuarios.sql`) |
| Publicação | `docs/` | Gerada por `npm run publicar` |

O projeto inicial em Angular ficou na seção [Histórico](#️-histórico-o-projeto-inicial-em-angular), no final deste arquivo.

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

Quem escreve precisa de um token. Antes do primeiro uso, crie o banco e as tabelas (`setup.sql`), depois a tabela de usuários (`usuarios.sql`):

```bash
sudo mariadb < sql/setup.sql
sudo mariadb dwii_db < sql/usuarios.sql
```

O comando abaixo deve ser executado dentro da pasta `api-node/`:

```bash
cd api-node
npm install
node criar-usuario.js rafael@portfolio.dev <senha>
```

Depois, inicie a API:

```bash
node server.js
```

Com a API em funcionamento, os comandos de login e os testes das rotas devem ser executados na **raiz do repositório**.

### Decisões de segurança na autenticação

* **Validade do token (`expiresIn: '24h'`):** O token JWT expira em 24 horas para equilibrar segurança e usabilidade — evita que o administrador precise refazer login a cada poucos minutos durante a manutenção do portfólio, mas limita o tempo de acesso caso o token seja interceptado.
* **Mensagem única no login (`Credenciais inválidas: e-mail ou senha incorretos.`):** A API devolve exatamente a mesma mensagem tanto quando o e-mail não existe quanto quando a senha está errada, impedindo que um atacante descubra quais e-mails estão cadastrados no banco por tentativa e erro.

* **`SEGREDO` do JWT no código (por enquanto):** a chave que assina e confere os tokens está escrita direto em `server.js`. Isso só serve durante o desenvolvimento, para a API rodar sem configuração extra. O repositório é público, então quem lê o código conhece a chave e consegue **forjar um token válido**, sem nunca ter feito login. Por isso, na Aula 29 o `SEGREDO` sai do código e passa a vir de uma variável de ambiente (`process.env.SEGREDO`, guardada em um `.env` que fica no `.gitignore`), e a chave que já foi publicada deve ser trocada por uma nova.

### GET `/api/projetos` (rota pública)

```bash
curl -i http://localhost:3000/api/projetos
```

**Resposta:**

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

[{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https://github.com/usuario/portfolio","ano":2026}]
```

### Login correto

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@portfolio.dev","senha":"<senha>"}'
```

**Resposta:**

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"token":"<token gerado no login>"}
```

### Login com senha incorreta ou e-mail inexistente

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@portfolio.dev","senha":"errada"}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Content-Type: application/json; charset=utf-8

{"erro":"Credenciais inválidas: e-mail ou senha incorretos."}
```

### Login sem senha

```bash
curl -i -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"email":"rafael@portfolio.dev"}'
```

**Resposta:**

```text
HTTP/1.1 400 Bad Request
Content-Type: application/json; charset=utf-8

{"erro":"Informe email e senha"}
```

### Criar um projeto (com token)

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto com tranca","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"id":8}
```

### POST sem o token

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Content-Type: application/json" \
-d '{"nome":"Qualquer um cria","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Content-Type: application/json; charset=utf-8

{"erro":"Acesso negado: você precisa enviar um token de autenticação."}
```

### GET `/api/projetos/:id` (rota pública)

```bash
curl -i http://localhost:3000/api/projetos/1
```

**Resposta:**

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https://github.com/usuario/portfolio","ano":2026}
```

### PUT `/api/projetos/:id` (com token)

```bash
curl -i -X PUT http://localhost:3000/api/projetos/8 \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Projeto com tranca (editado)","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"mensagem":"Projeto atualizado"}
```

### DELETE `/api/projetos/:id` (com token)

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/8 \
-H "Authorization: Bearer $TOKEN"
```

**Resposta:**

```text
HTTP/1.1 204 No Content
```

### DELETE sem o token

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/8
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Content-Type: application/json; charset=utf-8

{"erro":"Acesso negado: você precisa enviar um token de autenticação."}
```

### POST com token inválido ou expirado

```bash
curl -i -X POST http://localhost:3000/api/projetos \
-H "Authorization: Bearer ${TOKEN%?}x" \
-H "Content-Type: application/json" \
-d '{"nome":"Qualquer um cria","ano":2026}'
```

**Resposta:**

```text
HTTP/1.1 401 Unauthorized
Content-Type: application/json; charset=utf-8

{"erro":"Sua sessão expirou ou o token informado é inválido."}
```

### CRUD protegido em `/api/tecnologias`

**Criar tecnologia:**

```bash
curl -i -X POST http://localhost:3000/api/tecnologias \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Docker","categoria":"DevOps","ano_criacao":2013}'
```

**Resposta:**

```text
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"id":13}
```

**Alterar tecnologia:**

```bash
curl -i -X PUT http://localhost:3000/api/tecnologias/1 \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{"nome":"Docker Engine","categoria":"DevOps","ano_criacao":2013}'
```

**Resposta:**

```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"mensagem":"Tecnologia atualizada"}
```

**Apagar tecnologia:**

```bash
curl -i -X DELETE http://localhost:3000/api/tecnologias/1 \
-H "Authorization: Bearer $TOKEN"
```

**Resposta:**

```text
HTTP/1.1 204 No Content
```

### O que esta API ainda não faz

1. **Não possui refresh token nem lista de revogação (logout no servidor):** Se o administrador sair no front-end, o token é removido apenas do navegador, mas continua válido até completar as 24 horas caso alguém o tenha copiado.
2. **Não valida formatos avançados nos campos de entrada:** A API verifica apenas se os campos obrigatórios (`nome`, `email`, `senha`) foram preenchidos, sem validar se `link_github` é uma URL válida ou se `ano` está dentro de um intervalo específico.

---

### Aula 25: o Portfolio em React

O front-end principal da aplicação foi desenvolvido em `portfolio-react/` (Vite + React), ao lado do projeto inicial em Angular. Para rodar:

```bash
cd portfolio-react
npm install
npm run dev
```

A tela abre na porta 5173 e busca os projetos e tecnologias dinamicamente da API em Node.js.

## Como executar o projeto

### Aula 26: estado, lista e formulario

Os projetos sairam do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com `map`.

O formulario de contato (`src/Contato.jsx`) guarda o que a pessoa digita no estado, com `useState`.

Ele ainda nao envia nada: avisa e limpa os campos. O envio de verdade chega com a API.


### Aula 27: os projetos vêm da API

O front busca os projetos e o catalogo na API em Node, com `fetch` dentro de um `useEffect`.
O endereço da API fica no arquivo `.env` (`VITE_API_URL`), que o `src/api.js` lê com `import.meta.env.VITE_API_URL`. O arquivo `src/projetos.js` saiu: os dados moram no banco.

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

1. **Banco de dados:** inicie o MariaDB e importe os dois arquivos SQL, na raiz do repositório:
   ```bash
   sudo service mariadb start
   sudo mariadb < sql/setup.sql
   sudo mariadb dwii_db < sql/usuarios.sql
   ```
   O `sql/setup.sql` cria o banco `dwii_db`, o usuário do banco, as tabelas `projetos` e `tecnologias` e os dados de exemplo. O `sql/usuarios.sql` cria a tabela `usuarios`, usada no login.
2. **Criar usuário de login:** na pasta `api-node/`, rode `node criar-usuario.js rafael@portfolio.dev sua-senha` para cadastrar quem pode acessar a gestão.
3. **Subir a API:** ainda em `api-node/`, instale as dependências e inicie o servidor:
   ```bash
   npm install
   node server.js
   ```
4. **Liberar a porta 3000:** na aba *Ports* do Codespace, mude a visibilidade da porta `3000` para **Public**.
5. **Configurar o endereço no front:** abra `portfolio-react/.env` e coloque a URL pública da porta `3000` em `VITE_API_URL=...` (sem `/` no final). O `src/api.js` lê essa variável.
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
2. **Não confere o token sozinho, antes de pedir dados:** a tela de gestão só tem como saber que o token venceu quando a API responde `401`. Isso acontece assim que a tela abre e busca a lista (`GET /api/projetos/todos`), e também em qualquer escrita (cadastrar, editar ou excluir). Nos dois casos o `Gestao.jsx` chama `tratarTokenVencido`, que apaga o token e volta para o login com um aviso. O que falta é um aviso do tempo restante da sessão: o login só é pedido depois que a API recusa um pedido.

---

### Por que esconder a tela de gestão não protege os dados

Esconder rotas ou botões no React não protege os dados porque todo o código do front-end roda no navegador do usuário e qualquer pessoa pode fazer requisições diretas à API via terminal ou Postman. Quem realmente protege os dados é a **API no back-end**, que valida o token JWT no cabeçalho `Authorization` antes de permitir qualquer alteração no banco.

---

*Uso de IA: utilizei inteligência artificial como apoio para implementar a edição de projetos (`PUT`), o tratamento de token expirado (`401`) e a estruturação das seções deste README. Na revisão após a avaliação, também usei IA como apoio para a cópia de reserva dos projetos (`projetos-reserva.json` e o `catch` do `Inicio.jsx`), para a leitura do `VITE_API_URL` e para reorganizar este README.*

---

### Aula 29: o Portfolio publicado

Site: https://rafamassa67.github.io/portfolio-angular/

O front publicado mora no GitHub Pages, que serve a pasta `docs/` deste repositorio. A API e o banco continuam no Codespace: com o Codespace desligado, o site abre, avisa que nao conseguiu carregar os projetos e mostra uma cópia de reserva.

O `--base` do script `publicar` é `/portfolio-angular/`, o mesmo nome do repositório.

Para publicar de novo depois de mudar o front:

    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push

#### Com a API e sem a API

| Tela | Com a API rodando | Sem a API (Codespace desligado) |
| :--- | :--- | :--- | Mostra "Não deu para carregar o catálogo" e exibe a cópia de reserva (public/tecnologias-reserva.json), com aviso de dados fixos.
| Início (`/`) — projetos | Mostra os projetos publicados que vêm do banco. | Mostra o aviso "Não deu para carregar os projetos" e exibe a **cópia de reserva** (`public/projetos-reserva.json`), com a indicação de que são dados fixos. |
| Início (`/`) — catálogo | Lista as tecnologias do banco. | Mostra "Não deu para carregar o catálogo". |
| Gestão (`/gestao`) — login | Entra e guarda o token. | Mostra "Não foi possível conectar ao servidor. A API parece estar desligada." |
| Gestão (`/gestao`) — lista | Mostra todos os projetos, inclusive rascunhos, com Editar e Excluir. | Mostra "A API está desligada ou inacessível no momento. Verifique se o servidor está rodando." |

#### Cópia de reserva e `.env`

O endereço da API fica em `portfolio-react/.env` (`VITE_API_URL`). O Vite grava esse valor no código durante o `npm run publicar`, então confira o `.env` antes de publicar. A cópia de reserva é o arquivo `portfolio-react/public/projetos-reserva.json/tecnologias-reserva.json`, publicado junto com o site e lido pelo `Inicio.jsx` quando a API falha.

Antes de mostrar o site para alguem: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public (ela volta para Private quando o Codespace reinicia).


---

# 🕰️ Histórico: o projeto inicial em Angular

Antes do React, o front-end deste repositório foi feito em Angular, na pasta `portfolio-angular/`. Ela continua aqui como registro. O front em uso é o `portfolio-react/`. As seções abaixo descrevem o que foi feito naquela fase.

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
