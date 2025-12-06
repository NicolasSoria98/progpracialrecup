const express = require('express');
const router = express.Router();
const controller = require('../controllers/botControllers');

router.get('/', controller.getAllBots);
router.get('/:id', controller.getBotById);
router.post('/', controller.createBot);
router.delete('/:id', controller.deleteBot);
router.patch('/:id', controller.updateBot);
router.patch('/:id/modules', controller.updateModuleBot);

module.exports = router;