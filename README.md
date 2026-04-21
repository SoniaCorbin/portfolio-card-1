# Portfolio Card — Application Node.js

Une carte de visite / portfolio personnel sous forme d'application Node.js conteneurisée avec Docker.

## Description
Serveur HTTP Node.js (sans dépendances externes) qui sert une page HTML statique présentant un profil de développeur. L'application inclut également une route /health retournant un JSON de statut.

## Structure du projet
portfolio/
├── server.js       # Serveur Node.js principal
├── package.json    # Métadonnées du projet
├── Dockerfile      # Instructions de construction de l'image
├── .dockerignore   # Fichiers exclus de l'image
└── README.md       # Ce fichier

## Prérequis
Docker installé sur votre machine

## Construire l'image
bashdocker build -t portfolio-card .

## Lancer le conteneur
bashdocker run -p 3000:3000 portfolio-card

## L'application est ensuite accessible à l'adresse :
http://localhost:3000

## Route de santé :
http://localhost:3000/health

## Port utilisé
|Port conteneur | Port hôte | Description     |
———————————————————————————————————————————————
|    3000       |   3000    | Application web |

## Utiliser l'image depuis Docker Hub
bashdocker pull nocturne75/portfolio-card
docker run -p 3000:3000 nocturne75/portfolio-card

# Publier sur Docker Hub
bash# Tagger l'image
docker tag portfolio-card nocturne75/portfolio-card

# Se connecter à Docker Hub
docker login

# Publier l'image
docker push nocturne75/portfolio-card

# Liens de remise

Dépôt GitHub : https://github.com/SoniaCorbin/portfolio-card-1:1.0
Image Docker Hub : https://hub.docker.com/r/nocturne75/portfolio-card-1:1.0