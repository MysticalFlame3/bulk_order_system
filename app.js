const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./src/routes'); // index.js
const { error } = require('./src/utils/response');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routing
app.use('/api', routes); // /api prefix

// 404
app.use((req, res) => {
    error(res, 'Route not found', 404);
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err);
    error(res, 'Internal Server Error', 500);
});

module.exports = app;
