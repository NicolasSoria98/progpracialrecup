const express = require('express');
const app = express();
const logger = require('./middlewares/logger');
const timer = require('./middlewares/timer');
const errorHandler = require('./middlewares/errorHandler');
const auth = require('./middlewares/auth');

const botsRoutes = require('./routes/botsRoutes');
const duelsRoutes = require('./routes/duelsRoutes');
const tracksRoutes = require('./routes/tracksRoutes');
const testsRoutes = require('./routes/testRoutes');


app.use(express.json());
app.use(logger);
app.use(timer);

app.use('/bots', botsRoutes);
app.use('/duels',  duelsRoutes);
app.use('/tracks', tracksRoutes);
app.use('/logic-tests', testsRoutes);

app.use(errorHandler);

PORT = 3000;
app.listen(PORT);