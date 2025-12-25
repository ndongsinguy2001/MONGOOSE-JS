/*
  Fonctions demandées par le checkpoint Mongoose
  - Chaque fonction suit la convention Node.js (done callback)
  - Elles utilisent Mongoose pour effectuer : create, find, findOne, findById, update, remove, query chaining
  - Les fonctions sont commentées en français.
*/

const Person = require("./models/Person");

// 1) Créer et sauvegarder une personne (document.save)
function createAndSavePerson(done) {
  const jane = new Person({ name: "Jane", age: 30, favoriteFoods: ["pizza"] });
  // Utilisation de promesses pour supporter la dernière version de Mongoose
  jane
    .save()
    .then((data) => done(null, data))
    .catch((err) => done(err));
}

// 2) Créer plusieurs personnes avec Model.create()
function createManyPeople(arrayOfPeople, done) {
  Person.create(arrayOfPeople)
    .then((people) => done(null, people))
    .catch((err) => done(err));
}

// 3) Utiliser model.find() pour trouver toutes les personnes ayant un prénom donné
function findPeopleByName(personName, done) {
  Person.find({ name: personName })
    .then((people) => done(null, people))
    .catch((err) => done(err));
}

// 4) Utiliser model.findOne() pour trouver une personne qui aime un aliment donné
function findOneByFood(food, done) {
  Person.findOne({ favoriteFoods: food })
    .then((person) => done(null, person))
    .catch((err) => done(err));
}

// 5) Utiliser model.findById() pour trouver une personne par _id
function findPersonById(personId, done) {
  Person.findById(personId)
    .then((person) => done(null, person))
    .catch((err) => done(err));
}

// 6) Find, edit then save -> ajouter "hamburger" aux favoriteFoods puis sauvegarder
function findEditThenSave(personId, done) {
  const foodToAdd = "hamburger";
  Person.findById(personId)
    .then((person) => {
      if (!person) throw new Error("Person not found");
      person.favoriteFoods.push(foodToAdd);
      return person.save();
    })
    .then((updated) => done(null, updated))
    .catch((err) => done(err));
}

// 7) FindOneAndUpdate : trouver par name et définir age = 20, retourner le nouveau document
function findAndUpdate(personName, done) {
  const ageToSet = 20;
  Person.findOneAndUpdate({ name: personName }, { age: ageToSet }, { new: true })
    .then((updated) => done(null, updated))
    .catch((err) => done(err));
}

// 8) FindByIdAndRemove : supprimer par _id
function removeById(personId, done) {
  // Utilisation de findByIdAndDelete pour compatibilité avec les versions modernes de Mongoose
  Person.findByIdAndDelete(personId)
    .then((removed) => done(null, removed))
    .catch((err) => done(err));
}

// 9) Remove many people with name "Mary"
function removeManyPeople(done) {
  // L'exercice mentionnait Model.remove(), mais dans les versions récentes de Mongoose
  // la méthode a été retirée ; on utilise deleteMany() à la place pour compatibilité.
  Person.deleteMany({ name: "Mary" })
    .then((result) => done(null, result))
    .catch((err) => done(err));
}

// 10) Query chain : find burritos, sort by name, limit 2, hide age, exec
function queryChain(done) {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec()
    .then((results) => done(null, results))
    .catch((err) => done(err));
}

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
