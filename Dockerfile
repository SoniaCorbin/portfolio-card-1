# Etape 1 - image de base légère avec Node.js LTS
FROM node:18-alpine

# Métadonnées de l'image
LABEL maintainer="Sonia Corbin"
LABEL description="Portfolio / carte de visite - application Node.js"

# Définir le répertoire de travail dans le conteneur
WORKDIR /application

#Copier les fichiers de dependances en premier (optimisation du cache Docker)
 COPY package*.json ./

 # Installer les dépendances (si présentes)
 RUN npm install --omit=dev

 # Copier le reste du code source
 COPY . .

 # Exposer le port utilisé par l'application
 EXPOSE 3000

 # Lancer l'application
 CMD ["node", "server.js"]