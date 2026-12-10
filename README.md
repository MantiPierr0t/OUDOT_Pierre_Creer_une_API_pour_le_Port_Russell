# OUDOT_Pierre_Creer_une_API_pour_le_Port_Russell

# Port de Plaisance Russell – API de gestion

## 1. Présentation du projet

Ce projet a été réalisé dans le cadre de ma formation de Développeur Web et Web Mobile.

Le port de plaisance Russell souhaite disposer d'une application web permettant à la capitainerie de gérer ses catways, les réservations des plaisanciers et les comptes utilisateurs.

L'objectif de ce projet est de développer une API REST privée, sécurisée et connectée à une base de données MongoDB, ainsi qu'une interface web permettant d'effectuer les différentes opérations de gestion.

L'application utilise le moteur de modèles EJS afin de générer dynamiquement les pages HTML depuis le serveur.

## 2. Fonctionnalités de l'application

### Authentification

- Connexion par adresse e-mail et mot de passe.
- Gestion des sessions utilisateurs.
- Hachage des mots de passe.
- Protection des routes privées.
- Limitation des tentatives de connexion.
- Déconnexion sécurisée.

### Tableau de bord

- Affichage du nom de l'utilisateur connecté.
- Affichage de son adresse e-mail.
- Affichage de la date du jour.
- Consultation des réservations en cours.
- Navigation entre les différentes pages.
- Accès à la documentation Swagger.

### Gestion des catways

- Création d'un catway.
- Consultation de la liste des catways.
- Consultation des informations d'un catway.
- Modification de l'état d'un catway.
- Suppression d'un catway.
- Gestion des types long et short.

Le numéro et le type d'un catway ne peuvent pas être modifiés après sa création.

### Gestion des réservations

- Création d'une réservation.
- Consultation des réservations.
- Consultation d'une réservation particulière.
- Modification d'une réservation.
- Suppression d'une réservation.
- Vérification de l'existence du catway.
- Validation des dates.
- Détection des chevauchements de réservations.

### Gestion des utilisateurs

- Création d'un utilisateur.
- Consultation des utilisateurs.
- Consultation des informations d'un utilisateur.
- Modification d'un utilisateur.
- Suppression d'un utilisateur.
- Vérification de l'unicité des adresses e-mail.
- Validation des mots de passe.

## 3. Technologies utilisées

### Frontend

- HTML5 : structure des pages web.
- CSS3 : mise en forme et responsive design.
- JavaScript : interactions et gestion des événements.
- Fetch API : communication avec l'API REST.
- EJS : génération dynamique des pages HTML.
- Flexbox et CSS Grid : organisation des interfaces.

### Backend

- Node.js : environnement d'exécution JavaScript.
- Express.js : création du serveur et gestion des routes.
- Mongoose : communication avec MongoDB et modélisation des données.
- bcryptjs : hachage des mots de passe.
- express-session : gestion des sessions.
- connect-mongo : stockage des sessions dans MongoDB.
- dotenv : gestion des variables d'environnement.

### Base de données

- MongoDB.
- MongoDB Compass.

### Documentation et outils

- Swagger / OpenAPI.
- Visual Studio Code.
- Git.
- GitHub.
- npm.

## 4. Architecture du projet

Le projet est organisé en plusieurs dossiers afin de séparer les responsabilités du frontend, du backend et de la base de données.

### public/git&#x20;

Ce dossier contient les ressources statiques de l'application.

- css/style.css : feuille de style principale.
- js/app.js : fonctions communes.
- js/login.js : gestion de la connexion.
- js/dashboard.js : gestion du tableau de bord.
- js/catways.js : gestion des catways.
- js/reservations.js : gestion des réservations.
- js/users.js : gestion des utilisateurs.
- aide.html : page d'aide à la connexion.

### views/

Ce dossier contient les modèles EJS utilisés pour générer les pages HTML.

- index.ejs : page d'accueil.
- dashboard.ejs : tableau de bord.
- catways.ejs : gestion des catways.
- reservations.ejs : gestion des réservations.
- users.ejs : gestion des utilisateurs.
- error.ejs : page de gestion des erreurs.

### views/partials/

Ce dossier contient les composants réutilisables dans les différentes pages EJS.

- head.ejs : informations générales et ressources des pages.
- header.ejs : en-tête et menu de navigation.
- footer.ejs : pied de page.

### src/docs/

- swagger.js : configuration et documentation de l'API REST.

### src/middleware/

- auth.js : vérification de l'authentification et protection des routes.

### src/models/

- Catway.js : modèle de données des catways.
- Reservation.js : modèle de données des réservations.
- User.js : modèle de données des utilisateurs.

### src/routes/

- authRoutes.js : routes d'authentification.
- catwayRoutes.js : routes de gestion des catways.
- reservationRoutes.js : routes de gestion des réservations.
- userRoutes.js : routes de gestion des utilisateurs.

### scripts/

- create-user.js : script permettant de créer un utilisateur depuis le terminal.

### Fichiers à la racine

- server.js : point d'entrée de l'application.
- package.json : configuration du projet et dépendances.
- package-lock.json : versions des dépendances.
- .env.example : exemple de configuration.
- .gitignore : exclusion des fichiers sensibles et inutiles.
- catways.json : données initiales des catways.
- reservations.json : données initiales des réservations.
- README.md : documentation du projet.

## 5. Utilisation du moteur de modèles EJS

Le moteur de modèles EJS permet de générer dynamiquement les pages HTML depuis le serveur Express.

Son utilisation permet notamment :

- D'afficher des informations dynamiques.
- De réutiliser les composants communs.
- De limiter la duplication du code HTML.
- De faciliter la maintenance des interfaces.
- De transmettre des données du serveur vers les vues.

Les pages principales sont générées avec la méthode res.render() d'Express.

Les fichiers CSS et JavaScript restent indépendants des modèles EJS afin de conserver une séparation entre la structure, la présentation et les fonctionnalités.

## 6. Prérequis

Pour installer et utiliser l'application, les outils suivants sont nécessaires :

- Node.js.
- npm.
- MongoDB Community Server ou MongoDB Atlas.
- MongoDB Compass, facultatif.
- Git, facultatif pour une installation locale.
- Un navigateur web.

## 7. Installation du projet

Télécharger ou cloner le dépôt GitHub.

Ouvrir le dossier du projet dans Visual Studio Code.

Ouvrir un terminal à la racine du projet.

Installer les dépendances avec la commande suivante :

`npm install`

Pour installer les versions exactes des dépendances définies dans le fichier package-lock.json :

`npm ci`

## 8. Configuration des variables d'environnement

Créer un fichier .env à la racine du projet à partir du fichier .env.example.

Configurer les variables suivantes :

PORT=8080

MONGODB_URI=mongodb://127.0.0.1:27017/port_russell

SESSION_SECRET=VOTRE_CLE_SECRETE

NODE_ENV=development

TRUST_PROXY=0

Pour générer une clé de session sécurisée, utiliser la commande suivante :

`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

Copier la clé générée dans la variable SESSION_SECRET.

Le fichier .env contient des informations confidentielles. Il ne doit jamais être publié sur GitHub.

## 9. Configuration de MongoDB

Démarrer le service MongoDB.

Ouvrir MongoDB Compass.

Se connecter à l'adresse suivante :

mongodb://127.0.0.1:27017

Créer une base de données nommée :

port_russell

Créer les collections suivantes :

- catways
- reservations
- users

Importer le fichier catways.json dans la collection catways.

Importer le fichier reservations.json dans la collection reservations.

La collection users permet de stocker les comptes utilisateurs.

Les mots de passe sont hachés avant leur enregistrement dans la base de données.

## 10. Création du premier utilisateur

Le script scripts/create-user.js permet de créer le premier utilisateur de manière sécurisée depuis le terminal.

Cette méthode évite de rendre l'inscription publiquement accessible.

Les utilisateurs supplémentaires peuvent ensuite être créés et administrés depuis l'interface de gestion des utilisateurs après authentification.

Les identifiants du compte de démonstration sont transmis séparément au correcteur.

## 11. Démarrage de l'application

Pour démarrer le serveur :

`npm start`

Pour démarrer le serveur en mode développement avec Nodemon :

`npm run dev`

L'application est accessible à l'adresse suivante :

[http://localhost:8080](http://localhost:8080)

## 12. Pages de l'application

| Page              | Adresse                                                                            |
| ----------------- | ---------------------------------------------------------------------------------- |
| Accueil           | [http://localhost:8080](http://localhost:8080)                                     |
| Tableau de bord   | [http://localhost:8080/dashboard.html](http://localhost:8080/dashboard.html)       |
| Catways           | [http://localhost:8080/catways.html](http://localhost:8080/catways.html)           |
| Réservations      | [http://localhost:8080/reservations.html](http://localhost:8080/reservations.html) |
| Utilisateurs      | [http://localhost:8080/users.html](http://localhost:8080/users.html)               |
| Aide              | [http://localhost:8080/aide.html](http://localhost:8080/aide.html)                 |
| Documentation API | [http://localhost:8080/api-docs](http://localhost:8080/api-docs)                   |

Les pages de gestion nécessitent une authentification préalable.

Les URL se terminant par .html sont conservées pour la navigation, mais les pages principales sont générées dynamiquement avec EJS.

## 13. Documentation de l'API REST

L'API est documentée avec Swagger et OpenAPI.

La documentation est accessible à l'adresse suivante :

[http://localhost:8080/api-docs](http://localhost:8080/api-docs)

Swagger permet de consulter les routes disponibles, les méthodes HTTP, les paramètres, les corps de requêtes et les réponses de l'API.

### Authentification

| Méthode | Route       | Description          |
| ------- | ----------- | -------------------- |
| POST    | /api/login  | Connexion            |
| GET     | /api/me     | Utilisateur connecté |
| GET     | /api/logout | Déconnexion          |

### Catways

| Méthode | Route             | Description              |
| ------- | ----------------- | ------------------------ |
| GET     | /api/catways      | Liste des catways        |
| GET     | /api/catways/\:id | Détails d'un catway      |
| POST    | /api/catways      | Création d'un catway     |
| PUT     | /api/catways/\:id | Modification de son état |
| DELETE  | /api/catways/\:id | Suppression d'un catway  |

### Réservations

| Méthode | Route                                          | Description                        |
| ------- | ---------------------------------------------- | ---------------------------------- |
| GET     | /api/catways/\:id/reservations                 | Liste des réservations d'un catway |
| GET     | /api/catways/\:id/reservations/\:idReservation | Détails d'une réservation          |
| POST    | /api/catways/\:id/reservations                 | Création d'une réservation         |
| PUT     | /api/catways/\:id/reservations/\:idReservation | Modification d'une réservation     |
| DELETE  | /api/catways/\:id/reservations/\:idReservation | Suppression d'une réservation      |

### Utilisateurs

| Méthode | Route              | Description                   |
| ------- | ------------------ | ----------------------------- |
| GET     | /api/users         | Liste des utilisateurs        |
| GET     | /api/users/\:email | Détails d'un utilisateur      |
| POST    | /api/users         | Création d'un utilisateur     |
| PUT     | /api/users/\:email | Modification d'un utilisateur |
| DELETE  | /api/users/\:email | Suppression d'un utilisateur  |

Le préfixe /api permet de distinguer les routes de l'API REST des routes utilisées pour afficher les pages web.

## 14. Codes de réponse HTTP

| Code | Description                 |
| ---- | --------------------------- |
| 200  | Requête réussie             |
| 201  | Ressource créée             |
| 400  | Requête invalide            |
| 401  | Utilisateur non authentifié |
| 403  | Accès interdit              |
| 404  | Ressource introuvable       |
| 409  | Conflit ou doublon          |
| 429  | Trop de requêtes            |
| 500  | Erreur interne du serveur   |

## 15. Modèles de données

### Catway

- catwayNumber : numéro unique du catway.
- catwayType : type du catway, long ou short.
- catwayState : description de l'état du catway.

### Reservation

- catwayNumber : numéro du catway réservé.
- clientName : nom du client.
- boatName : nom du bateau.
- startDate : date de début de réservation.
- endDate : date de fin de réservation.

### User

- username : nom de l'utilisateur.
- email : adresse e-mail unique.
- password : mot de passe haché.

## 16. Sécurité de l'application

Plusieurs mécanismes de sécurité sont mis en place :

- Hachage des mots de passe avec bcryptjs.
- Authentification par session.
- Protection des routes privées.
- Protection des pages de gestion.
- Validation des données côté serveur.
- Vérification de l'unicité des adresses e-mail.
- Limitation des tentatives de connexion.
- Utilisation de variables d'environnement.
- Gestion des erreurs HTTP.
- Destruction de la session lors de la déconnexion.
- Création sécurisée du premier utilisateur.

Les informations confidentielles ne doivent pas être intégrées au code source ni publiées sur GitHub.

## 17. Tests fonctionnels

Les fonctionnalités suivantes font partie du plan de validation de l'application :

- Installation des dépendances.
- Connexion à MongoDB.
- Démarrage du serveur.
- Affichage des pages EJS.
- Connexion et déconnexion.
- Affichage du tableau de bord.
- Création, consultation, modification et suppression des catways.
- Création, consultation, modification et suppression des réservations.
- Création, consultation, modification et suppression des utilisateurs.
- Validation des données.
- Détection des chevauchements de réservations.
- Accès à la documentation Swagger.
- Adaptation des interfaces aux différentes tailles d'écran.

Les tests doivent être réalisés en environnement local puis renouvelés après le déploiement.

## 18. Déploiement de l'application

L'application est conçue pour être déployée sur un service d'hébergement compatible avec Node.js et une base de données MongoDB distante.

Les variables d'environnement doivent être configurées directement sur la plateforme d'hébergement.

Lien du dépôt GitHub :

À compléter.

Lien de l'application hébergée :

À compléter.

Lien de la documentation Swagger en ligne :

À compléter.

Les identifiants de démonstration sont transmis séparément au correcteur pour des raisons de sécurité.

## 19. Fichiers exclus du dépôt GitHub

Les fichiers et dossiers suivants ne doivent pas être publiés :

- node_modules/
- .env
- .vscode/
- logs/
- Fichiers temporaires.
- Fichiers contenant des informations confidentielles.

Le fichier .gitignore permet d'exclure automatiquement ces éléments.

Le fichier .env.example doit être conservé afin de faciliter la configuration du projet.

## 20. Compétences mobilisées

La réalisation de ce projet m'a permis de mettre en pratique les compétences suivantes :

- Développement d'interfaces web avec HTML et CSS.
- Programmation JavaScript.
- Utilisation d'un moteur de modèles EJS.
- Développement backend avec Node.js et Express.
- Création d'une API REST.
- Gestion d'une base de données NoSQL.
- Modélisation des données avec Mongoose.
- Mise en place d'un système d'authentification.
- Sécurisation d'une application web.
- Gestion des opérations CRUD.
- Documentation d'une API avec Swagger.
- Versionnement du code avec Git et GitHub.
- Préparation au déploiement d'une application web.

## 21. Auteur

Pierre Oudot

Formation : Développeur Web et Web Mobile

Projet : Créer une API pour le Port de Plaisance Russell

Année : 2026

## 22. Conclusion

Ce projet propose une solution de gestion centralisée destinée à la capitainerie du port de plaisance Russell.

L'application permet de gérer les catways, les réservations et les utilisateurs depuis une interface web dynamique, connectée à une API REST et à une base de données MongoDB.

L'utilisation de HTML, CSS, JavaScript et EJS permet de proposer une interface structurée, dynamique et maintenable.

Ce projet pédagogique constitue une mise en pratique des compétences acquises au cours de ma formation de Développeur Web et Web Mobile.
