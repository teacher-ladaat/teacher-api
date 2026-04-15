import express from 'express'
import { config } from 'dotenv'
import cors from 'cors'

import { connectDB } from './config/db.js';
import todosRouter from './routes/todos.router.js';
import cakesRouter from './routes/cakes.router.js';
import quizzesRouter from './routes/quizzes.router.js';
import githubRouter from './routes/github.router.js';
import proxyRouter from './routes/proxy.router.js';
import { errorHandler, notFound } from './middlewares/errorHandling.middleware.js';
import morgan from 'morgan';

config();

connectDB();

const app = express();
const port = process.env.PORT ?? 5000;

app.use(morgan('dev'));

app.use(cors());

app.use(express.json());
app.use(express.urlencoded());

app.get('/', (req, res) => {
    res.send('Hello Teacher API!');
});

app.use('/todos', todosRouter);
app.use('/cakes', cakesRouter);
app.use('/quizzes', quizzesRouter);
app.use('/github', githubRouter);
app.use('/events', proxyRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
});
