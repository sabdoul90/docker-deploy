const User = require("../models/User");
const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(403).json({ message: "Token manquant" });

        const decoded = jwt.verify(token, "SECRET123");

        const user = await User.findByPk(decoded.id);
        if (!user) return res.status(401).json({ message: "Utilisateur invalide" });

        req.user = user;
        next();

    } catch (error) {
        res.status(401).json({ message: "Token invalide" });
    }
};