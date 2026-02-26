const express = require('express');
const router = express.Router();
const LigaController = require('../controllers/ligaController');

// Listar todas as ligas
router.get('/', LigaController.index);

// Mostrar formulário de criação
router.get('/create', LigaController.create);

// Salvar nova liga
router.post('/', LigaController.store);

// Mostrar formulário de edição
router.get('/:id/edit', LigaController.edit);

// Atualizar liga
router.put('/:id', LigaController.update);

// Deletar liga
router.delete('/:id', LigaController.destroy);

module.exports = router;

