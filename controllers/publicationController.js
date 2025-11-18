const { Publication } = require("../models");

module.exports = {

    create: async (req, res) => {
        try {
            const { titre, description } = req.body;

            const publication = await Publication.create({
                titre,
                description,
                UserId: req.user.id
            });

            res.json({ message: "Publication créée", publication });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    all: async (req, res) => {
        try {
            const publications = await Publication.findAll({
                where: { UserId: req.user.id }
            });

            res.json(publications);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    update: async (req, res) => {
        try {
            const { id } = req.params;

            const publication = await Publication.findOne({
                where: { id, UserId: req.user.id }
            });

            if (!publication) return res.status(404).json({ message: "Non trouvé" });

            await publication.update(req.body);

            res.json({ message: "Mise à jour réussie", publication });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    delete: async (req, res) => {
        try {
            const { id } = req.params;

            const publication = await Publication.findOne({
                where: { id, UserId: req.user.id }
            });

            if (!publication) return res.status(404).json({ message: "Non trouvé" });

            await publication.destroy();

            res.json({ message: "Suppression réussie" });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};