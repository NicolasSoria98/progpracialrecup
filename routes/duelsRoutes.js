const controller = require('../controllers/duelControllers');   
const express = require('express');
const router = express.Router();

router.get('/', controller.getAllDuels);
router.get('/:id', controller.getDuelById);
router.post('/', controller.createDuel);
router.delete('/:id', controller.deleteDuel);
router.patch('/:id', controller.updateDuel);

module.exports = router;