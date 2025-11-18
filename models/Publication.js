module.exports = (sequelize, DataTypes) => {
    const Publication = sequelize.define("Publication", {
        titre: DataTypes.STRING,
        description: DataTypes.TEXT
    });

    Publication.associate = (models) => {
        Publication.belongsTo(models.User, { foreignKey: "userId" });
    };

    return Publication;
};
