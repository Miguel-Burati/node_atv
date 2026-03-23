const express = require('express');

const app = express();

const usuariosRoutes = require('./routes/usuarios.routes');

const logger = require('./middlewares/logger.middleware');

app.use(logger);

app.use(express.json());

app.use('/usuarios', usuariosRoutes);

module.exports = app;