const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  console.log("🔥 AUTH HIT 🔥");

  let token = req.header('Authorization');
  console.log("RAW TOKEN:", token);

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    // Remove Bearer
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    console.log("CLEAN TOKEN:", token);

    const decoded = jwt.verify(token, "secretkey");
    console.log("DECODED:", decoded);

    // 🔥 THIS IS THE MOST IMPORTANT LINE
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    console.error("JWT ERROR:", error.message);
    res.status(401).json({ message: "Invalid token" });
  }
};