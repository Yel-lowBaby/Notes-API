const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    console.log("Auth middleware running");

let token = req.header('Authorization');

if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
}

try {
    if (token.startsWith("Bearer ")) {
        token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded user:", decoded);

    req.user = decoded;

    next();
} catch(error) {
    console.error(error.message);
    res.status(401).json({ message: "Invalid token" });
}
};