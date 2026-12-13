# Lista de Tarefas Full Stack

Primeiro projeto Full Stack desenvolvido para estudo, com o objetivo de praticar desenvolvimento de APIs REST, integração entre frontend e backend, manipulação de dados e persistência em banco de dados relacional.

A aplicação permite gerenciar tarefas por meio de uma interface desenvolvida em React, integrada a uma API REST construída com Node.js e Express.

O projeto começou utilizando arquivos JSON para persistência local e, posteriormente, passou por uma migração para PostgreSQL, utilizando o Supabase como serviço de banco de dados.

## Tecnologias utilizadas

### Backend

- Node.js
- Express
- PostgreSQL
- Supabase
- Biblioteca pg para conexão e consultas ao banco de dados
- CORS
- Dotenv
- API REST
- Módulo nativo Crypto para geração de UUID
- SQL para manipulação dos dados
- Consultas parametrizadas
- Middlewares para validação e tratamento de erros

### Frontend

- React
- Vite
- JavaScript
- JSX
- HTML semântico
- CSS
- Fetch API
- React Hooks: useState e useEffect

## Funcionalidades do backend

- Criar uma tarefa
- Listar todas as tarefas
- Buscar uma tarefa pelo ID
- Editar o título de uma tarefa
- Alterar o status da tarefa
- Excluir uma tarefa
- Buscar tarefas pelo título
- Filtrar tarefas concluídas ou pendentes
- Validar os dados recebidos
- Retornar erros em formato JSON
- Permitir a comunicação entre frontend e backend utilizando CORS
- Persistir os dados em um banco de dados PostgreSQL

## Banco de dados

Inicialmente, o projeto utilizava um arquivo JSON para armazenar as tarefas.

Posteriormente, foi realizada uma migração para PostgreSQL, utilizando o Supabase como plataforma de hospedagem do banco de dados.

A integração foi realizada por meio da biblioteca `pg`, com gerenciamento de conexões através de um Pool.

A estrutura do banco conta com uma tabela `tasks`, contendo:

- `id`: identificador único da tarefa (UUID).
- `titulo`: descrição da tarefa.
- `concluida`: status de conclusão.
- `created_at`: data e horário de criação.

As operações de consulta, inserção, atualização e exclusão passaram a ser realizadas diretamente no PostgreSQL, utilizando consultas parametrizadas.

## Arquitetura do projeto

O backend foi organizado em camadas para separar as responsabilidades:

- **Routes:** definição dos endpoints da API.
- **Controllers:** gerenciamento das requisições e respostas HTTP.
- **Models:** comunicação com o banco de dados e execução das consultas SQL.
- **Middlewares:** validação de dados e tratamento de erros.
- **Database:** configuração da conexão com PostgreSQL.

## Testes realizados

- Teste de conexão entre backend e PostgreSQL.
- Teste das operações CRUD pela API REST.
- Teste de integração entre frontend, backend e banco de dados.
- Verificação da persistência dos dados no Supabase.

## Versionamento 

As etapas iniciais de backend e frontend foram desenvolvidas no StackBlitz, em um ambiente sem acesso ao Git e ao GitHub.

Posteriormente, o desenvolvimento e as melhorias passaram a ser realizados localmente, com as etapas seguintes documentadas por meio de commits.