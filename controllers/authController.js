require("dotenv").config();
const { User } = require('../models');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


module.exports = {

    register: async (req, res) => {
        console.log(req.body);
        try {
            const { nom, prenom, email, password } = req.body;

            const exist = await User.findOne({ where: { email } });
            if (exist) return res.status(400).json({ message: "Email existe déjà" });

            const hash = await bcrypt.hash(password, 10);

            const user = await User.create({
                nom, prenom, email, password: hash
            });

            res.json({ message: "Inscription réussie", user });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ where: { email } });
            if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

            const valid = await bcrypt.compare(password, user.password);
            if (!valid) return res.status(400).json({ message: "Mot de passe incorrect" });

            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.json({ message: "Connexion réussie", token });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};
