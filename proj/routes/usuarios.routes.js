const express = require('express');

const router = express.Router();

const usuariosController = require('../controllers/usuarios.controller');

router.get('/', usuariosController.listar);

router.get('/', usuariosController.cadastrar);

router.get('/:id', usuariosController.buscarPorId);

router.get('/:id', usuariosController.remover);

module.exports = router;