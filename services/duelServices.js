const repository = require('../repositories/duelsRepository');

async function getAllDuels() {
    const duels = await repository.getAllDuels();
    return duels;
}

async function getDuelById(id) {
    const duel = await repository.getDuelById(id);
    return duel;
}

async function createDuel(duel) {
    const duelNuevo = {
        bot1: duel.bot1,
        bot2: duel.bot2,
        result: duel.result,
        date: duel.date
    };
    const duels = await repository.getAllDuels();
    duelNuevo.id = duels.length > 0 
    ? Math.max(...duels.map(duel => duel.id)) + 1
    : 1;
    return await repository.createDuel(duelNuevo);
}

async function deleteDuel(id) {
    const duel = await repository.getDuelById(id);
    if(!duel) {
        return null;
    }
    return await repository.deleteDuel(id);
}

async function updateDuel(id, updates) {
    const duel = await repository.getDuelById(id);
    if(!duel) {
        return null;
    }
    return await repository.updateDuel(id, updates);
}

module.exports = {
    getAllDuels,
    getDuelById,
    createDuel,
    deleteDuel,
    updateDuel
}