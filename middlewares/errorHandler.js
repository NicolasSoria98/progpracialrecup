async function errorHandler(err, req, res, next) {
    statusCode= 500;
    message = 'error del servidor pa'
    if(err.message.includes('no encontrado')) {
        statusCode = 404;
        message = 'no encontrado';
    }
    if(err.message.includes('no autorizado')) {
        statusCode = 401;
        message = 'no autorizado';
    }
    if(err.message.includes('no es valido')) {
        statusCode = 400;
        message = 'no es valido';
    }
    if(err.message.includes('duplicado')) {
        statusCode = 409;
        message = 'duplicado';
    }
    res.status(statusCode).json({message});
}

module.exports = errorHandler;
