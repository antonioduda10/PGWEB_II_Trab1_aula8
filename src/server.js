import express from 'express';
import alunoRoutes from './routes/alunoRoutes.js';

const app = express();

app.use(express.json());
app.use('/api', alunoRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;
