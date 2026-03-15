const mysql = require('mysql2/promise');
require('dotenv').config();
const fs = require('fs');

async function initDB() {
    const config = {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT,
        ssl: {
            rejectUnauthorized: true,
            ca: fs.readFileSync(process.env.DB_CA)
        }
    };

    const connection = await mysql.createConnection(config);

    console.log('Connected to TiDB Cloud. Setting up tables...');

    await connection.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            profile_pic VARCHAR(255)
        );
    `);

    await connection.query(`
        CREATE TABLE IF NOT EXISTS categories (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(50) NOT NULL UNIQUE
        );
    `);

    await connection.query(`
        CREATE TABLE IF NOT EXISTS transactions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            product VARCHAR(100),
            date DATE,
            status VARCHAR(50),
            amount DECIMAL(10,2),
            user_id INT,
            category_id INT,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );
    `);

    // Insert some default categories if they don't exist
    await connection.query(`
        INSERT IGNORE INTO categories (name) VALUES 
        ('Food'), ('Travel'), ('Rent'), ('Entertainment'), ('Electronics'), ('Fashion'), ('Lifestyles');
    `);

    console.log('✅ Remote Database Initialized Successfully!');
    await connection.end();
}

initDB().catch(console.error);
