const repository = require('../repositories/logicRepository');

async function getAllLogicTests() {
    const logicTests = await repository.getAllLogicTests();
    return logicTests;
}

async function getLogicTestById(id) {
    const logicTest = await repository.getLogicTestById(id);
    return logicTest;
}

async function createLogicTest(logicTest) {
    const logicTestNuevo = {
        title: logicTest.title,
        difficulty: logicTest.difficulty,
        timeLimit: logicTest.timeLimit,
        baseRewardFormula: logicTest.baseRewardFormula,
        penaltyFormula: logicTest.penaltyFormula
    };
    const logicTests = await repository.getAllLogicTests();
    logicTestNuevo.id = logicTests.length > 0 
    ? Math.max(...logicTests.map(logicTest => logicTest.id)) + 1
    : 1;
    return await repository.createLogicTest(logicTestNuevo);
}

async function deleteLogicTest(id) {
    const logicTest = await repository.getLogicTestById(id);
    if(!logicTest) {
        return null;
    }
    return await repository.deleteLogicTest(id);
}

async function updateLogicTest(id, updates) {
    const logicTest = await repository.getLogicTestById(id);
    if(!logicTest) {
        return null;
    }
    return await repository.updateLogicTest(id, updates);
}

module.exports = {
    getAllLogicTests,
    getLogicTestById,
    createLogicTest,
    deleteLogicTest,
    updateLogicTest
}