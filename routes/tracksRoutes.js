const controller = require('../controllers/trackController');   
const express = require('express');
const router = express.Router();

router.get('/', controller.getAllTracks);
router.get('/:id', controller.getTrackById);
router.post('/', controller.createTrack);
router.delete('/:id', controller.deleteTrack);
router.patch('/:id', controller.updateTrack);


module.exports = router;