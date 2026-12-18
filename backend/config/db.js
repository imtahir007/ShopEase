
const sql = require("mssql/msnodesqlv8");

const server =
  process.env.DB_SERVER || "DESKTOP-O84ONCF\\SQLEXPRESS";

const database =
  process.env.DB_DATABASE || "ShopEaseDB";

const config = {
  connectionString:
    `Driver={ODBC Driver 18 for SQL Server};` +
    `Server={${server}};` +
    `Database={${database}};` +
    `Trusted_Connection=Yes;` +
    `Encrypt=No;` +
    `TrustServerCertificate=Yes;`,

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let poolPromise;

async function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config).catch((err) => {
      poolPromise = null;
      throw err;
    });
  }

  return poolPromise;
}

module.exports = { sql, getPool };
