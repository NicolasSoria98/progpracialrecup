async function logger(req, res, next) {
    method = req.method;
    url = req.url;
    body = req.body;
    next();
}

module.exports = logger;