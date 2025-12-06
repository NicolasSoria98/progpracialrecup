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

async function getAllDuels() {
    const data = await readData();
    return data.duels;
}

async function getDuelById(id) {
    const data = await readData();
    return data.duels.find(duel => duel.id === id);
}

async function createDuel(duel) {
    const data = await readData();
    data.duels.push(duel);
    await saveData(data);
    return duel;
}
async function deleteDuel(id) {
    const data = await readData();
    const index = data.duels.findIndex(duel => duel.id === id);
    if(index === -1) {
        return null;
    }
    const eliminado = data.duels.splice(index, 1)[0];
    await saveData(data);
    return eliminado;
}

async function updateDuel(id, updates) {
    const data = await readData();
    const index = data.duels.findIndex(duel => duel.id === id);
    if (index === -1) {
        return null;
    }
    data.duels[index] = {...data.duels[index], ...updates};
    await saveData(data);
    return data.duels[index];
}

module.exports = {
    getAllDuels,
    getDuelById,
    createDuel,
    deleteDuel,
    updateDuel
}