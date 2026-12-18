const useSqlAuthentication = Boolean(process.env.DB_USER && process.env.DB_PASSWORD);
// Local Windows development can keep using Trusted Connection. A hosted backend
// can use SQL authentication by defining DB_USER and DB_PASSWORD.
const sql = useSqlAuthentication ? require("mssql") : require("mssql/msnodesqlv8");
const server = process.env.DB_SERVER || "localhost";
const database = process.env.DB_DATABASE || "ShopEaseDB";

const config = useSqlAuthentication
  ? {
      server,
      port: Number(process.env.DB_PORT || 1433),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database,
      options: {
        encrypt: process.env.DB_ENCRYPT !== "false",
        trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === "true",
      },
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    }
  : {
      connectionString:
        `Driver={ODBC Driver 18 for SQL Server};` +
        `Server={${server}};` +
        `Database={${database}};` +
        `Trusted_Connection=Yes;` +
        `Encrypt=${process.env.DB_ENCRYPT || "No"};` +
        `TrustServerCertificate=${process.env.DB_TRUST_SERVER_CERTIFICATE || "Yes"};`,
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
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
