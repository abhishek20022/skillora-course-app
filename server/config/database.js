const mysql = require("mysql2/promise");

async function initializeConnection() {
  try {

    // 🔍 DEBUG LOGS (temporary)
    console.log("DB_HOST =", process.env.DB_HOST);
    console.log("DB_USER =", process.env.DB_USER);
    console.log("DB_PASSWORD =", process.env.DB_PASSWORD ? "YES" : "NO");

    const connectionConfig = {
      host: process.env.DB_HOST || "127.0.0.1",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "skillora_db",
      port: 3306,
    };

    const connection = await mysql.createConnection(connectionConfig);

    console.log("✅ MySQL connected successfully");
    return connection;

  } catch (err) {
    console.error("❌ Error connecting to database:", err.message);
    throw err;
  }
}

module.exports = { initializeConnection };
