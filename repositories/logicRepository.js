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

async function getAllLogicTests() {
    const data = await readData();
    return data.logicTests;
}

async function getLogicTestById(id) {
    const data = await readData();
    return data.logicTests.find(logicTest => logicTest.id === id);
}

async function createLogicTest(logicTest) {
    const data = await readData();
    data.logicTests.push(logicTest);
    await saveData(data);
    return logicTest;
}

async function deleteLogicTest(id) {
    const data = await readData();
    const index = data.logicTests.findIndex(logicTest => logicTest.id === id);
    if(index === -1) {
        return null;
    }
    const eliminado = data.logicTests.splice(index, 1)[0];
    await saveData(data);
    return eliminado;
}

async function updateLogicTest(id, updates) {
    const data = await readData();
    const index = data.logicTests.findIndex(logicTest => logicTest.id === id);
    if (index === -1) {
        return null;
    }
    data.logicTests[index] = {...data.logicTests[index], ...updates};
    await saveData(data);
    return data.logicTests[index];
}

module.exports = {
    getAllLogicTests,
    getLogicTestById,
    createLogicTest,
    deleteLogicTest,
    updateLogicTest
}