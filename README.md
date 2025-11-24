# CRUD Academia

Sistema simples para gerenciar alunos de academia com Node.js, Express, MySQL e Handlebars.

## Estrutura

```
crud_academia/
├── index.js              # Arquivo principal
├── package.json          # Dependências
├── database.sql          # Script do banco
├── views/                # Templates Handlebars
│   ├── layouts/
│   │   └── main.handlebars
│   ├── home.handlebars
│   ├── listar.handlebars
│   ├── criar.handlebars
│   ├── editar.handlebars
│   ├── buscar.handlebars
│   └── erro.handlebars
└── public/css/
    └── style.css
```

## Instalação

### 1. Criar banco de dados

Abra o MySQL Workbench ou phpMyAdmin e execute:

```sql
CREATE DATABASE IF NOT EXISTS academia_db;
USE academia_db;

CREATE TABLE IF NOT EXISTS alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  idade INT NOT NULL,
  plano ENUM('mensal', 'anual') NOT NULL,
  objetivo ENUM('emagrecimento', 'hipertrofia') NOT NULL
);
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Iniciar servidor

```bash
npm start
```

Acesse: http://localhost:3000

## Funcionalidades

- Cadastrar aluno
- Listar alunos
- Buscar por plano
- Editar objetivo
- Deletar aluno

## Tecnologias

- Node.js
- Express
- MySQL
- Handlebars
