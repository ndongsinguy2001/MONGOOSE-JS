/*****************************************************
 * MODÈLE PERSON (MONGOOSE)
 *****************************************************/

const mongoose = require("mongoose");

// Création du schéma Person
const personSchema = new mongoose.Schema({
  // Nom de la personne (obligatoire)
  name: {
    type: String,
    required: true,
  },

  // Âge de la personne
  age: {
    type: Number,
  },

  // Liste des aliments préférés
  favoriteFoods: {
    type: [String],
    default: [],
  },
});

// Création du modèle à partir du schéma
const Person = mongoose.model("Person", personSchema);

// Export du modèle
module.exports = Person;
