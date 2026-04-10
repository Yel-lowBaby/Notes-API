module.exports = (req, res, next) => {
    console.log("Middleware is working");

    next();
}