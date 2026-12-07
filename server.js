const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");

dotenv.config();
const app = express();

// Middleware
app.use(express.static("public")); // Pour servir les fichiers HTML/CSS
app.use(bodyParser.urlencoded({ extended: true }));

// Connexion à MongoDB
mongoose.connect(process.env.DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ Connecté à MongoDB"))
    .catch(err => console.log(err));

// Routes
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Lancer le serveur
app.listen(3000, () => {
    console.log("🚀 Serveur en ligne sur http://localhost:3000");
});



const Reservation = require("./models/reservations");

app.post("/reserve", async (req, res) => {
    const { name, email, phone, date, guests } = req.body;
    const newReservation = new Reservation({ name, email, phone, date, guests });

    await newReservation.save();
    res.send("✅ Réservation confirmée !");
});



// Définir le schéma du menu
const menuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
});

// Créer un modèle basé sur le schéma
const MenuItem = mongoose.model('MenuItem', menuItemSchema);


app.post('/menu', (req, res) => {
    const { name, description, price } = req.body;
  
    const newMenuItem = new MenuItem({
      name,
      description,
      price,
    });
  
    newMenuItem.save()
      .then(() => res.send('Menu item added successfully!'))
      .catch(err => res.status(400).send('Error: ' + err));
  });
  
