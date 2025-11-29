import express from 'express';
import alunoService from '../services/alunoService.js';

const router = express.Router();

// POST /alunos - Criar aluno
router.post('/alunos', async (req, res) => {
  try {
    const aluno = await alunoService.criarAluno(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /alunos - Listar alunos
router.get('/alunos', async (req, res) => {
  try {
    const alunos = await alunoService.listarAlunos();
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /alunos/:id - Buscar aluno por ID
router.get('/alunos/:id', async (req, res) => {
  try {
    const aluno = await alunoService.buscarAlunoPorId(req.params.id);
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado' });
    }
    res.json(aluno);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /alunos/:id - Atualizar aluno
router.put('/alunos/:id', async (req, res) => {
  try {
    const aluno = await alunoService.atualizarAluno(req.params.id, req.body);
    res.json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /alunos/:id - Deletar aluno
router.delete('/alunos/:id', async (req, res) => {
  try {
    await alunoService.deletarAluno(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
