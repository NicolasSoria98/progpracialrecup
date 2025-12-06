const services = require('../services/tracksServices');

async function getAllTracks(req, res) {
    const tracks = await services.getAllTracks();
    res.status(200).json(tracks);
}

async function getTrackById(req, res) {
    const track = await services.getTrackById(req.params.id);
    if(!track) {
        res.status(404).json({error: 'no encontado'});
        return;
    }
    res.status(200).json(track);
}

async function createTrack(req, res) {
    const track = await services.createTrack(req.body);
    res.status(201).json(track);
}

async function deleteTrack(req, res) {
    const track = await services.deleteTrack(req.params.id);
    if(!track) {
        res.status(404).json({error: 'no encontrado'});
        return;
    }
    res.status(200).json(track);
}

async function updateTrack(req, res) {
    const track = await services.updateTrack(req.params.id, req.body);
    if(!track) {
        res.status(404).json({error: 'no encontrado'});
        return;
    }
    res.status(200).json(track);
}

module.exports = {
    getAllTracks,
    getTrackById,
    createTrack,
    deleteTrack,
    updateTrack
}