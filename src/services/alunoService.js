import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const alunoService = {
  // Validar dados do aluno
  validarAluno(dados) {
    if (!dados.nome || dados.nome.trim().length < 3) {
      throw new Error('Nome deve ter pelo menos 3 caracteres');
    }
    if (!dados.matricula || dados.matricula.trim().length === 0) {
      throw new Error('Matrícula é obrigatória');
    }
    if (!dados.email || !dados.email.includes('@')) {
      throw new Error('Email inválido');
    }
    if (!dados.curso || dados.curso.trim().length === 0) {
      throw new Error('Curso é obrigatório');
    }
    return true;
  },

  // Criar aluno
  async criarAluno(dados) {
    this.validarAluno(dados);
    
    const aluno = await prisma.aluno.create({
      data: {
        nome: dados.nome,
        matricula: dados.matricula,
        email: dados.email,
        curso: dados.curso
      }
    });
    
    return aluno;
  },

  // Listar todos os alunos
  async listarAlunos() {
    return await prisma.aluno.findMany();
  },

  // Buscar aluno por ID
  async buscarAlunoPorId(id) {
    return await prisma.aluno.findUnique({
      where: { id: parseInt(id) }
    });
  },

  // Atualizar aluno
  async atualizarAluno(id, dados) {
    this.validarAluno(dados);
    
    const aluno = await prisma.aluno.update({
      where: { id: parseInt(id) },
      data: {
        nome: dados.nome,
        matricula: dados.matricula,
        email: dados.email,
        curso: dados.curso
      }
    });
    
    return aluno;
  },

  // Deletar aluno
  async deletarAluno(id) {
    return await prisma.aluno.delete({
      where: { id: parseInt(id) }
    });
  }
};

export default alunoService;
