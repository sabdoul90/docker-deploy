module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("User", {
        nom: DataTypes.STRING,
        prenom: DataTypes.STRING,
        email: { type: DataTypes.STRING, unique: true },
        password: DataTypes.STRING
    });

    User.associate = (models) => {
        User.hasMany(models.Publication, { foreignKey: "userId" });
    };

    return User;
};
