const services = require('../services/testServices');

async function getAllLogicTests(req, res) {
    const logicTests = await services.getAllLogicTests();
    res.status(200).json(logicTests);
}

async function getLogicTestById(req, res) {
    const logicTest = await services.getLogicTestById(req.params.id);
    if(!logicTest) {
        res.status(404).json({error: 'no encontado'});
        return;
    }
    res.status(200).json(logicTest);
}

async function createLogicTest(req, res) {
    const logicTest = await services.createLogicTest(req.body);
    res.status(201).json(logicTest);
}

async function deleteLogicTest(req, res) {
    const logicTest = await services.deleteLogicTest(req.params.id);
    if(!logicTest) {
        res.status(404).json({error: 'no encontrado'});
        return;
    }
    res.status(200).json(logicTest);
}

async function updateLogicTest(req, res) {
    const logicTest = await services.updateLogicTest(req.params.id, req.body);
    if(!logicTest) {
        res.status(404).json({error: 'no encontrado'});
        return;
    }
    res.status(200).json(logicTest);
}

module.exports = {
    getAllLogicTests,
    getLogicTestById,
    createLogicTest,
    deleteLogicTest,
    updateLogicTest
}