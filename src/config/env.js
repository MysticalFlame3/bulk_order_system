require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    USER: process.env.DB_USER || 'root',
    PASSWORD: process.env.DB_PASSWORD || '',
    NAME: process.env.DB_NAME || 'bulk_order_db',
    CONNECTION_LIMIT: parseInt(process.env.DB_CONNECTION_LIMIT) || 10
  },
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
