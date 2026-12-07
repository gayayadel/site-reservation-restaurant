# Site de réservation pour restaurant

Site web d'un restaurant avec **réservation en ligne** et **gestion du menu**, construit avec **Node.js**, **Express** et **MongoDB** (Mongoose).

## Fonctionnalités

- page d'accueil (`public/index.html`) ;
- formulaire de réservation (`public/reservation.html`) : nom, e-mail, téléphone, date, nombre de personnes ; les réservations sont enregistrées dans MongoDB (`POST /reserve`) ;
- page menu (`public/front.html`) et ajout de plats (`POST /menu`).

## Structure

```
server.js              # serveur Express et routes
models/reservations.js # schéma Mongoose des réservations
public/                # pages HTML
.env.example           # modèle de configuration
```

## Installation

Prérequis : Node.js et une base MongoDB (locale ou Atlas).

```bash
npm install
cp .env.example .env     # puis adapter DATABASE_URL
npm start
```

Le site est alors accessible sur <http://localhost:3000>.

## Auteur

- Gaya Yadel
