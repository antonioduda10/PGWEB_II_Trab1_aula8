import { describe, it, expect } from 'vitest';
import { alunoService } from '../src/services/alunoService.js';

describe('AlunoService - Validação', () => {
  it('deve validar aluno com dados corretos', () => {
    const alunoValido = {
      nome: 'João Silva',
      matricula: '2023001',
      email: 'joao@email.com',
      curso: 'Engenharia de Software'
    };

    expect(() => alunoService.validarAluno(alunoValido)).not.toThrow();
  });

  it('deve rejeitar aluno com nome muito curto', () => {
    const alunoInvalido = {
      nome: 'Jo',
      matricula: '2023001',
      email: 'joao@email.com',
      curso: 'Engenharia de Software'
    };

    expect(() => alunoService.validarAluno(alunoInvalido))
      .toThrow('Nome deve ter pelo menos 3 caracteres');
  });

  it('deve rejeitar aluno sem matrícula', () => {
    const alunoInvalido = {
      nome: 'João Silva',
      matricula: '',
      email: 'joao@email.com',
      curso: 'Engenharia de Software'
    };

    expect(() => alunoService.validarAluno(alunoInvalido))
      .toThrow('Matrícula é obrigatória');
  });

  it('deve rejeitar aluno com email inválido', () => {
    const alunoInvalido = {
      nome: 'João Silva',
      matricula: '2023001',
      email: 'emailinvalido',
      curso: 'Engenharia de Software'
    };

    expect(() => alunoService.validarAluno(alunoInvalido))
      .toThrow('Email inválido');
  });

  it('deve rejeitar aluno sem curso', () => {
    const alunoInvalido = {
      nome: 'João Silva',
      matricula: '2023001',
      email: 'joao@email.com',
      curso: ''
    };

    expect(() => alunoService.validarAluno(alunoInvalido))
      .toThrow('Curso é obrigatório');
  });
});
