const { Pool } = require("pg");

// Cria um pool para gerenciar as conexões com o PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Identifica erros inesperados nas conexões do pool
pool.on("error", (error) => {
  console.error("Erro inesperado no PostgreSQL:", error);
});

module.exports = pool;
