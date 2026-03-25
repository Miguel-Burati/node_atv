const express = require('express');

const router = express.Router();

const usuariosController = require('../controllers/usuarios.controller');

router.get('/', usuariosController.listar);

router.post('/', usuariosController.cadastrar);

router.get('/:id', usuariosController.buscarPorId);

router.delete('/:id', usuariosController.remover);

module.exports = router;