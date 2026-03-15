const mysql = require('mysql2');

// Create a connection pool (better for performance than a single connection)
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: {
        rejectUnauthorized: true,
        // The CA is usually managed by the system, but we'll allow an override via environment
        ca: process.env.DB_CA ? require('fs').readFileSync(process.env.DB_CA) : undefined
    }
});

// Export the promise-based version so we can use async/await
module.exports = pool.promise();
