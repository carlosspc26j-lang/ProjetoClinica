// src/index.ts
import express from 'express';
import { IndexController } from './controllers';

const app = express();
const port = process.env.PORT || 3000;

const indexController = new IndexController();

app.use(express.json());

// Define suas rotas aqui
app.get('/', indexController.getHome.bind(indexController));

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});