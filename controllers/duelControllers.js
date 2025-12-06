const service  = require('../services/duelServices');

async function getAllDuels(req, res, next) {
    try {
        const duels = await service.getAllDuels();
        res.status(200).json(duels);
    } catch (error) {
        next(error);
    }
}
async function getDuelById(req, res, next) {
    try {
        const {id} = req.params;
        const duel = await service.getDuelById(id);
        return res.status(200).json(duel);
    } catch (error) {
        next(error);
    }
}

async function createDuel(req, res, next) {
    try {
        const duel = req.body;
        const duelNuevo = await service.createDuel(duel);
        return res.status(201).json(duelNuevo);
    } catch (error) {
        next(error);
    }
}

async function deleteDuel(req, res, next) {
    try {
        const {id} = req.params;
        const duel = await service.deleteDuel(id);
        return res.status(200).json(duel);
    } catch (error) {
        next(error);
    }
}

async function updateDuel(req, res, next) {
    try {
        const {id} = req.params;
        const updates = req.body;
        const duel = await service.updateDuel(id, updates);
        return res.status(200).json(duel);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllDuels,
    getDuelById,
    createDuel,
    deleteDuel,
    updateDuel
}