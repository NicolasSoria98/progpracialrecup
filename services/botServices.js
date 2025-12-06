repository = require('../repositories/botsRepository');

async function getAllBots() {
    const bots = await repository.getAllBots();
    return bots;
}

async function getBotById(id) {
    const bot = await repository.getBotById(id);
    return bot;
}


async function validateBot(bot) {
    if(bot.processing < 10 || bot.processing > 200) {
        throw new Error('procesamiento invalido');
    }
    if(bot.memory < 10 || bot.memory > 200) {
        throw new Error('memoria invalida');
    }
    if(rank !== 1) {
        throw new Error('nivel invalido')
    }
    if(modules.weight > 100) {
        throw new Error('peso invalido');
    }

}
async function createBot(bot) {
    await validateBot(bot);
    const botNuevo = {
        name: bot.name,
        generation: bot.generation,
        processing: bot.processing,
        memory: bot.memory,
        battery: 100,
        load: 0,
        xp: 0,
        rank: 1,
        modules: bot.modules.map(module => ({
            name: module.name,
            weight: module.weight,
            bonusType: module.bonusType
        }))
    };
    const bots = await repository.getAllBots();
    botNuevo.id = bots.length > 0 
    ? Math.max(...bots.map(bot => bot.id)) + 1
    : 1;
    return await repository.createBot(botNuevo);
}

async function deleteBot(id) {
    const bot = await repository.getBotById(id);
    if(!bot) {
        return null;
    }
    return await repository.deleteBot(id);
}

async function updateBot(id, updates) {
    const bot = await repository.getBotById(id);
    if(!bot) {
        return null;
    }
    return await repository.updateBot(id, updates);
}
async function updateModuleBot(idBot, updates) {
    const bot = await repository.getBotById(idBot);
    if(!bot) {
        return null;
    }
    const index = bot.modules.findIndex(module => module.name === updates.name);
    if(index === -1) {
        return null;
    }
    bot.modules[index] = {...bot.modules[index], ...updates};
    await repository.updateBot(idBot, bot);
    return bot;
}


module.exports = {
    getAllBots,
    getBotById,
    createBot,
    deleteBot,
    updateBot,
    updateModuleBot
}