import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server.js';

describe('Rotas de Alunos', () => {
  it('GET /api/alunos - deve retornar lista de alunos', async () => {
    const response = await request(app)
      .get('/api/alunos')
      .expect('Content-Type', /json/);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /api/alunos - deve retornar erro ao criar aluno com dados inválidos', async () => {
    const alunoInvalido = {
      nome: 'Jo',
      matricula: '2023001',
      email: 'emailinvalido',
      curso: 'Engenharia'
    };

    const response = await request(app)
      .post('/api/alunos')
      .send(alunoInvalido)
      .expect('Content-Type', /json/);

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});
