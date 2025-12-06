const fs = require('fs').promises;
const path = require('path');

const pathFile = path.join(__dirname, '../data/league.json');

async function readData() {
    try {
        const data = await fs.readFile(pathFile, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return {bots: [],tracks: [],logicTests: [],trainings: [],duels: []};
    }
}

async function saveData(data) {
    await fs.writeFile(pathFile, JSON.stringify(data));
}

async function getAllTracks() {
    const data = await readData();
    return data.tracks;
}

async function getTrackById(id) {
    const data = await readData();
    return data.tracks.find(track => track.id === id);
}

async function createTrack(track) {
    const data = await readData();
    data.tracks.push(track);
    await saveData(data);
    return track;
}

async function deleteTrack(id) {
    const data = await readData();
    const index = data.tracks.findIndex(track => track.id === id);
    if(index === -1) {
        return null;
    }
    const eliminado = data.tracks.splice(index, 1)[0];
    await saveData(data);
    return eliminado;
}

async function updateTrack(id, updates) {
    const data = await readData();
    const index = data.tracks.findIndex(track => track.id === id);
    if (index === -1) {
        return null;
    }
    data.tracks[index] = {...data.tracks[index], ...updates};
    await saveData(data);
    return data.tracks[index];
}

module.exports = {
    getAllTracks,
    getTrackById,
    createTrack,
    deleteTrack,
    updateTrack
}