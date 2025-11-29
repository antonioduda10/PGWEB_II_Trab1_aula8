# Projeto Alunos - API com Testes

API Node.js para gerenciamento de alunos com testes automatizados usando Vitest.

## Instalação

```bash
npm install
```

## Configurar Banco de Dados

```bash
npx prisma migrate dev --name init
```

## Executar o Servidor

```bash
npm run dev
```

## Executar Testes

```bash
# Rodar todos os testes
npm test

# Rodar com cobertura
npm run test:coverage
```

## Rotas Disponíveis

- `POST /api/alunos` - Cadastrar aluno
- `GET /api/alunos` - Listar todos os alunos
- `GET /api/alunos/:id` - Buscar aluno por ID

## Exemplo de Requisição

```json
{
  "nome": "João Silva",
  "matricula": "2023001",
  "email": "joao@email.com",
  "curso": "Engenharia de Software"
}
```
