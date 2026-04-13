const express = require("express");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: "postgres",
  password: "123",
  database: "postgres",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("Conectado no banco"))
  .catch((err) => console.error("Erro ao conectar:", err));

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("API rodando na porta 3000");
});
