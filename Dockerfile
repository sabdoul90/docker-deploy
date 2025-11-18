# Image de base Node.js
FROM node:18

# Crée le dossier de travail
WORKDIR /app

# Copie les fichiers package.json et package-lock.json
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie tout le projet
COPY . .

# Installe dotenv globalement si nécessaire
RUN npm install dotenv --save

# Expose le port défini dans .env
EXPOSE 1896

CMD ["sh", "-c", "sleep 10 && npx sequelize-cli db:migrate && npm start"]
