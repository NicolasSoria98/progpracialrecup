const service  = require('../services/botServices');

async function getAllBots(req, res, next) {
    try {
        const bots = await service.getAllBots();
        res.status(200).json(bots);
    } catch (error) {
        next(error);
    }
}

async function getBotById(req, res, next) {
    try {
        const {id} = req.params;
        const bot = await service.getBotById(id);
        return res.status(200).json(bot);
    } catch (error) {
        next(error);
    }
}

async function createBot(req, res, next) {
    try {
        const bot = req.body;
        const botNuevo = await service.createBot(bot);
        return res.status(201).json(botNuevo);
    } catch (error) {
        next(error);
    }
}

async function deleteBot(req, res, next) {
    try {
        const {id} = req.params;
        const bot = await service.deleteBot(id);
        return res.status(200).json(bot);
    } catch (error) {
        next(error);
    }
}

async function updateBot(req, res, next) {
    try {
        const {id} = req.params;
        const updates = req.body;
        const bot = await service.updateBot(id, updates);
        return res.status(200).json(bot);
    } catch (error) {
        next(error);
    }
}

async function updateModuleBot(req, res, next) {
    try {
        const {id} = req.params;
        const updates = req.body;
        const bot = await service.updateModuleBot(id, updates);
        return res.status(200).json(bot);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllBots,
    getBotById,
    createBot,
    deleteBot,
    updateBot,
    updateModuleBot
}