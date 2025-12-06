const repository = require('../repositories/tracksRepository');

async function getAllTracks() {
    const tracks = await repository.getAllTracks();
    return tracks;
}

async function getTrackById(id) {
    const track = await repository.getTrackById(id);
    return track;
}
async function createTrack(track) {
    if(track.complexity < 1 || track.complexity > 10) {
        throw new Error('complejidad invalida');
    }
    const trackNuevo = {
        name: track.name,
        complexity: track.complexity,
        length: track.length,
        energyCostBase: track.energyCostBase,
        processingDemand: track.processingDemand
    };
    const tracks = await repository.getAllTracks();
    trackNuevo.id = tracks.length > 0 
    ? Math.max(...tracks.map(track => track.id)) + 1
    : 1;
    return await repository.createTrack(trackNuevo);
}

async function deleteTrack(id) {
    const track = await repository.getTrackById(id);
    if(!track) {
        return null;
    }
    return await repository.deleteTrack(id);
}

async function updateTrack(id, updates) {
    const track = await repository.getTrackById(id);
    if(!track) {
        return null;
    }
    return await repository.updateTrack(id, updates);
}


module.exports = {
    getAllTracks,
    getTrackById,
    createTrack,
    deleteTrack,
    updateTrack
}