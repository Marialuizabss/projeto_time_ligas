const express = require('express');
const router = express.Router();
const TimeController = require('../controllers/timeController');

// Listar todos os times
router.get('/', TimeController.index);

// Mostrar formulário de criação
router.get('/create', TimeController.create);

// Salvar novo time
router.post('/', TimeController.store);

// Mostrar formulário de edição
router.get('/:id/edit', TimeController.edit);

// Atualizar time
router.put('/:id', TimeController.update);

// Deletar time
router.delete('/:id', TimeController.destroy);

module.exports = router;

