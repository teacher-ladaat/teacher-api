import express from 'express'
import { config } from 'dotenv'
import cors from 'cors'
import fs from 'fs'
import { marked } from 'marked'

import { connectDB } from './config/db.js';
import todosRouter from './routes/todos.router.js';
import cakesRouter from './routes/cakes.router.js';
import recipesRouter from './routes/recipes.router.js';
import productsRouter from './routes/products.router.js';
import quizzesRouter from './routes/quizzes.router.js';
import githubRouter from './routes/github.router.js';
import eventsRouter from './routes/events.routes.js';
import sitesRouter from './routes/sites.router.js';
import usersRouter from './routes/users.router.js';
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
    try {
        const readmeContent = fs.readFileSync('./README.md', 'utf-8');
        const htmlContent = marked(readmeContent);

        const htmlPage = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Teacher API Documentation</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                    background-color: #f5f5f5;
                }
                h1, h2, h3 {
                    color: #0066cc;
                    border-bottom: 2px solid #0066cc;
                    padding-bottom: 10px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    background-color: white;
                    margin: 20px 0;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                th {
                    background-color: #0066cc;
                    color: white;
                    padding: 12px;
                    text-align: left;
                    font-weight: bold;
                }
                td {
                    border: 1px solid #ddd;
                    padding: 12px;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
                tr:hover {
                    background-color: #f0f0f0;
                }
                code {
                    background-color: #f4f4f4;
                    padding: 2px 6px;
                    border-radius: 3px;
                    font-family: 'Courier New', monospace;
                }
                a {
                    color: #0066cc;
                    text-decoration: none;
                }
                a:hover {
                    text-decoration: underline;
                }
                ul, ol {
                    margin: 15px 0;
                }
            </style>
        </head>
        <body>
            ${htmlContent}
        </body>
        </html>
        `;

        res.send(htmlPage);
    } catch (error) {
        res.status(500).send('<h1>Error</h1><p>Could not load README documentation</p>');
    }
});

app.use('/todos', todosRouter);
app.use('/cakes', cakesRouter);
app.use('/recipes', recipesRouter);
app.use('/products', productsRouter);
app.use('/quizzes', quizzesRouter);
app.use('/github', githubRouter);
app.use('/events', eventsRouter);
app.use('/sites', sitesRouter);
app.use('/users', usersRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
});
