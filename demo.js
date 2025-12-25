// Demo script pour exécuter les fonctions du checkpoint Mongoose
// Il se connecte à la DB, appelle chaque fonction exportée de `queries.js` et affiche les résultats.

require("dotenv").config();
const mongoose = require("mongoose");
const queries = require("./queries");

// Helper pour transformer les fonctions style Node (fn(...args, done)) en Promises
function callAsPromise(fn, ...args) {
  return new Promise((resolve, reject) => {
    fn(...args, (err, data) => {
      if (err) return reject(err);
      resolve(data);
    });
  });
}

async function runDemo() {
  if (!process.env.MONGO_URI) {
    console.error("❌ MONGO_URI introuvable dans .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connecté pour la démo");

    console.log("\n1) createAndSavePerson");
    const created = await callAsPromise(queries.createAndSavePerson);
    console.log(created);

    console.log("\n2) createManyPeople");
    const many = await callAsPromise(queries.createManyPeople, [
      { name: "Mary", age: 25, favoriteFoods: ["burritos", "salad"] },
      { name: "John", age: 22, favoriteFoods: ["burritos"] },
      { name: "Alice", age: 29, favoriteFoods: ["pizza"] },
    ]);
    console.log(many);

    console.log("\n3) findPeopleByName (Mary)");
    const foundMary = await callAsPromise(queries.findPeopleByName, "Mary");
    console.log(foundMary);

    console.log("\n4) findOneByFood (burritos)");
    const sameFood = await callAsPromise(queries.findOneByFood, "burritos");
    console.log(sameFood);

    console.log("\n5) findPersonById (created._id)");
    const foundById = await callAsPromise(queries.findPersonById, created._id);
    console.log(foundById);

    console.log("\n6) findEditThenSave (add hamburger to created)");
    const edited = await callAsPromise(queries.findEditThenSave, created._id);
    console.log(edited);

    console.log("\n7) findAndUpdate (John -> age 20)");
    const updated = await callAsPromise(queries.findAndUpdate, "John");
    console.log(updated);

    console.log("\n8) removeById (remove created)");
    const removed = await callAsPromise(queries.removeById, created._id);
    console.log(removed);

    console.log("\n9) removeManyPeople (name: Mary)");
    const rm = await callAsPromise(queries.removeManyPeople);
    console.log(rm);

    console.log("\n10) queryChain (find burritos, sort, limit 2, hide age)");
    const chain = await callAsPromise(queries.queryChain);
    console.log(chain);

    console.log("\n✅ Démo terminée");
  } catch (err) {
    console.error("❌ Erreur dans la démo :", err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

runDemo();