const mysql = require('mysql2');
const env = require('./env');
const logger = require('../utils/logger');

const pool = mysql.createPool({
    host: env.DB.HOST,
    user: env.DB.USER,
    password: env.DB.PASSWORD,
    database: env.DB.NAME,
    waitForConnections: true,
    connectionLimit: env.DB.CONNECTION_LIMIT,
    queueLimit: 0,
    dateStrings: true // Return dates as strings
});

pool.on('connection', (connection) => {
    logger.info(`New database connection established: ${connection.threadId}`);
});

pool.on('error', (err) => {
    logger.error('Database pool error', err);
});

const promisePool = pool.promise();

module.exports = promisePool;
