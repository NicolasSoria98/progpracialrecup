const controller = require('../controllers/testControllers');   
const express = require('express');
const router = express.Router();

router.get('/', controller.getAllLogicTests);
router.get('/:id', controller.getLogicTestById);
router.post('/', controller.createLogicTest);
router.delete('/:id', controller.deleteLogicTest);
router.patch('/:id', controller.updateLogicTest);

module.exports = router;