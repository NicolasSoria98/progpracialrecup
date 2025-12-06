constfs = require('fs').promises;
const path = require('path');

const pathFile = path.join(__dirname, '../data/league.json');

async function readData() {
    try {
        const data = await fs.promises.readFile(pathFile, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return {bots: [],tracks: [],logicTests: [],trainings: [],duels: []};
    }
}

async function saveData(data) {
    await fs.promises.writeFile(pathFile, JSON.stringify(data));
}

async function getAllBots() {
    const data = await readData();
    return data.bots;
}

async function getBotById(id) {
    const data = await readData();
    return data.bots.find(bot => bot.id === id);
}

async function createBot(bot) {
    const data = await readData();
    data.bots.push(bot);
    await saveData(data);
    return bot;
}

async function deleteBot(id) {
    const data = await readData();
    const index = data.bots.findIndex(bot => bot.id === id);
    if(index === -1) {
        return null;
    }
    const eliminado = data.bots.splice(index, 1)[0];
    await saveData(data);
    return eliminado;
}

async function updateBot(id, updates) {
    const data = await readData();
    const index = data.bots.findIndex(bot => bot.id === id);
    if (index === -1) {
        return null;
    }
    data.bots[index] = {...data.bots[index], ...updates};
    await saveData(data);
    return data.bots[index];
}

module.exports = {
    getAllBots,
    getBotById,
    createBot,
    deleteBot,
    updateBot
}
