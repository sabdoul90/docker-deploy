require("dotenv").config();
const express = require("express");

const cors = require("cors");
const { sequelize } = require('./models');

require("./models/User");
require("./models/Publication");

const authRoutes = require("./routes/authRoute");
const publicationRoutes = require("./routes/publicationRoute");


const app = express();
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/publications", publicationRoutes);



const PORT = process.env.PORT || 1960;

sequelize.authenticate().then(() => {
    console.log('Connexion etablie avec la base de données');
    app.listen(PORT, () => console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`));
}).catch((e) => {
    console.error('erreur lors du lancement', e);
});