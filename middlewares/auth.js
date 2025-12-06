async function auth(req, res, next) {
    const token = req.headers.authorization;
    if(!token) {
        return res.status(401).json({error: 'no autorizado'});
    }
    next();
}
module.exports = auth;