import express from 'express'
import { config } from 'dotenv'

config();

const app = express();
const port = process.env.PORT ?? 5000;

app.get('/', (req, res) => {
    res.send('Hello Teacher API!')
});

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
});
