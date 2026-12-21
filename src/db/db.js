import mysql2 from 'mysql2'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql2.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

const Promisepool = pool.promise()

Promisepool.query('SELECT 1')
    .then(() => {
        console.log('⚡ Connected to MySQL Database Successfully!');
    })
    .catch((err) => {
        console.error('❌ MySQL Connection Error:', err.message);
        process.exit(0)
    });

export default Promisepool;