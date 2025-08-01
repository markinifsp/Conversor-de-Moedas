const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('cambio.db');

app.use(cors());
app.use(express.json());

db.prepare(`
    CREATE TABLE IF NOT EXISTS taxas (
        moeda_origem TEXT,
        moeda_destino TEXT,
        taxa REAL,
        PRIMARY KEY (moeda_origem, moeda_destino)
    )
`).run();

app.get('/taxa', (req, res) => {
    const { origem, destino } = req.query;
    const row = db.prepare(
        `SELECT taxa FROM taxas WHERE moeda_origem = ? AND moeda_destino = ?`
    ).get(origem, destino);

    res.json({ taxa: row ? row.taxa : null });
});

app.post('/taxa', (req, res) => {
    const { origem, destino, taxa } = req.body;
    db.prepare(`
        INSERT OR REPLACE INTO taxas (moeda_origem, moeda_destino, taxa)
        VALUES (?, ?, ?)
    `).run(origem, destino, taxa);
    res.json({ message: 'Taxa salva com sucesso!' });
});

app.listen(3000, () => {
    console.log('🚀 Backend rodando em http://localhost:3000');
});
