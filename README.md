# Conecta Cirúrgico

O Conecta Cirúrgico é uma aplicação web criada para aproximar médicos e instrumentadores cirúrgicos. A plataforma permite cadastrar, consultar, editar, excluir e filtrar profissionais por informações como especialidade e cidade.

O projeto foi desenvolvido como trabalho final do curso de programação, utilizando frontend em HTML, CSS e JavaScript e backend em Node.js, Express e SQLite.

## Demonstração

![Tela do Conecta Cirúrgico](docs/conecta-cirurgico.png)

## Funcionalidades

* Cadastro de instrumentadores cirúrgicos
* Listagem de profissionais cadastrados
* Edição dos dados dos profissionais
* Exclusão de profissionais
* Filtro por cidade
* Filtro por especialidade
* Validação de campos obrigatórios
* Validação de e-mail
* Tratamento de erros da API
* Persistência dos dados em banco SQLite

## Tecnologias utilizadas

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express
* SQLite
* CORS
* dotenv

## Estrutura do projeto

O projeto está dividido em duas partes principais:

* `backend`: responsável pela API, regras de negócio e banco de dados.
* `frontend`: responsável pelas telas e interação com o usuário.

A estrutura principal é:

```text
Conecta-cirurgico/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── services/
│   │   └── api.js
│   ├── cadastro.html
│   ├── index.html
│   ├── script.js
│   └── style.css
├── docs/
│   └── conecta-cirurgico.png
├── .gitignore
└── README.md
```

## Como executar o projeto

### 1. Clonar o repositório

Clone o projeto utilizando o comando:

```bash
git clone https://github.com/millyrdf/Conecta-cirurgico.git
```

Depois entre na pasta do projeto:

```bash
cd Conecta-cirurgico
```

### 2. Configurar o backend

Entre na pasta `backend`:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` dentro da pasta `backend`, baseado no arquivo `.env.example`, com o seguinte conteúdo:

```env
PORT=3000
```

### 3. Popular o banco de dados

Ainda dentro da pasta `backend`, execute:

```bash
npm run popular
```

Esse comando cria os dados de exemplo utilizados para demonstração da aplicação.

Ele pode ser executado novamente caso seja necessário restaurar os dados de demonstração.

### 4. Iniciar o backend

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Também é possível iniciar com:

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`.

### 5. Executar o frontend

Com o backend em execução, abra a pasta `frontend` no VS Code.

Abra o arquivo `index.html` utilizando a extensão **Live Server**.

A aplicação será aberta no navegador e se comunicará com a API executada na porta 3000.

## Rotas da API

A API possui as seguintes rotas:

| Método | Rota                    | Descrição                       |
| ------ | ----------------------- | ------------------------------- |
| GET    | `/instrumentadores`     | Lista todos os instrumentadores |
| GET    | `/instrumentadores/:id` | Busca um instrumentador pelo ID |
| POST   | `/instrumentadores`     | Cadastra um novo instrumentador |
| PATCH  | `/instrumentadores/:id` | Atualiza um instrumentador      |
| DELETE | `/instrumentadores/:id` | Remove um instrumentador        |

## Exemplo de cadastro

Um instrumentador pode ser cadastrado utilizando dados como:

* Nome
* E-mail
* Formação
* Especialidade
* Experiência
* Cidade

Exemplo:

```text
Nome: Mariana Souza
E-mail: mariana.souza@email.com
Formação: Técnico em Instrumentação Cirúrgica
Especialidade: Ortopedia
Experiência: Mais de 5 anos
Cidade: Curitiba
```

## Arquitetura do backend

O backend foi separado em camadas para organizar as responsabilidades da aplicação:

* **Routes:** definem as rotas disponíveis na API.
* **Controllers:** recebem as requisições HTTP e retornam as respostas.
* **Services:** concentram as regras de negócio e validações.
* **Repositories:** realizam o acesso ao banco de dados.
* **Database:** configura o SQLite e os dados de demonstração.

Essa separação evita misturar regras de negócio, acesso ao banco de dados e tratamento HTTP no mesmo arquivo.

## Decisões técnicas

### SQLite

O SQLite foi escolhido por ser um banco de dados simples e adequado ao escopo acadêmico do projeto.

Os dados permanecem armazenados mesmo depois que o servidor é reiniciado.

### Consultas parametrizadas

As operações SQL utilizam parâmetros `?` para enviar os valores ao banco de dados.

Isso evita inserir diretamente os valores recebidos dentro das consultas SQL e torna o acesso ao banco mais seguro.

### Validação no backend

Além das validações existentes no HTML, o backend também verifica os dados recebidos.

Dessa forma, as regras da aplicação não dependem apenas do navegador.

### API centralizada

As chamadas do frontend para o backend ficam concentradas no arquivo:

`frontend/services/api.js`

Isso facilita a manutenção e permite centralizar o tratamento de erros.

### Separação entre frontend e backend

O frontend é responsável pela interface e interação com o usuário, enquanto o backend concentra as regras de negócio, validações, acesso ao banco de dados e API.

Essa separação facilita a organização e manutenção do projeto.

## Segurança

Os seguintes arquivos não são enviados para o GitHub:

* `node_modules`
* `.env`
* arquivos `.db`

O arquivo `.env.example` é mantido no repositório porque contém somente a estrutura necessária para configuração e não possui informações sensíveis.

As consultas ao banco utilizam parâmetros `?`, evitando a inserção direta dos valores recebidos nas instruções SQL.

## Tratamento de erros

A aplicação apresenta mensagens ao usuário quando ocorre um problema durante a comunicação com a API.

Caso o backend esteja indisponível, o frontend informa que não foi possível conectar ao servidor, evitando uma tela sem resposta.

As mensagens de validação retornadas pela API também são apresentadas ao usuário.

## Melhorias futuras

* Cadastro de médicos
* Autenticação e login
* Busca por disponibilidade
* Perfil completo dos profissionais
* Sistema de avaliações
* Solicitação de instrumentador para procedimentos
* Notificações entre médicos e instrumentadores

## Autor

Projeto desenvolvido por Leandro Araujo como trabalho final do curso de programação.
