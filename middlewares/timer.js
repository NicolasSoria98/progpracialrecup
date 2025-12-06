async function timer(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        const ms = Date.now() - start;
    });
    next();
}

module.exports = timer;