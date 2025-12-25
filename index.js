/*****************************************************
 * IMPORTATIONS
 *****************************************************/

// Permet de lire les variables du fichier .env
require("dotenv").config();

// Import de mongoose
const mongoose = require("mongoose");

// Import du modèle Person
const Person = require("./models/Person");

/*****************************************************
 * CONNEXION À MONGODB ATLAS
 *****************************************************/

// Vérification que l'URI est bien chargée
console.log("URI chargée :", process.env.MONGO_URI);

// Connexion à la base de données
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI introuvable dans .env");
  process.exit(1);
}

// Connexion à la base de données (Mongoose gère maintenant les options par défaut)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connexion réussie à MongoDB Atlas");

    /*****************************************************
     * TEST : CRÉER ET SAUVEGARDER UNE PERSONNE
     *****************************************************/

    const personne = new Person({
      name: "Samba Test",
      age: 23,
      favoriteFoods: ["riz", "poulet"],
    });

    // Fonction utilitaire : ajoute une personne si le nom n'existe pas déjà
    async function addPersonIfNotExists(personData) {
      const existing = await Person.findOne({ name: personData.name });
      if (existing) {
        console.log(`ℹ️ Personne déjà présente : ${existing.name}`);
        return existing;
      }
      const p = new Person(personData);
      return p.save();
    }

    (async () => {
      try {
        const saved1 = await addPersonIfNotExists({
          name: "Samba Test",
          age: 23,
          favoriteFoods: ["riz", "poulet"],
        });
        console.log("✅ Personne :", saved1);

        const saved2 = await addPersonIfNotExists({
          name: "Bravo",
          age: 27,
          favoriteFoods: ["couscous", "lait"],
        });
        console.log("✅ Personne :", saved2);
      } catch (err) {
        console.error("❌ Erreur lors de la sauvegarde :", err);
      } finally {
        // Fermeture propre de la connexion
        mongoose.connection.close();
      }
    })();
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion MongoDB :", err);
  });
