# Mongoose checkpoint

## Usage

- Copier `.env.example` en `.env` et remplir MONGO_URI:

```
MONGO_URI="your-mongodb-uri"
```

- Installer les dépendances:
```
npm install
```

- Lancer le projet:
```
npm start    # node .
```

- Lancer en mode développement (avec nodemon):
```
npm run dev
```

## Ce que contient ce projet
- `models/Person.js` : schéma Mongoose avec `name` (required), `age`, `favoriteFoods`.
- `queries.js` : implémentation des fonctions demandées par le checkpoint (création, recherche, mise à jour, suppression, chaîne de requête). Les fonctions sont commentées en français.
- `.env` : doit contenir `MONGO_URI` (ignoré par Git grâce à `.gitignore`).

## Notes
- Le code commente chaque fonction et utilise des promesses/async-friendly patterns. Certaines méthodes historiques (callback-based) sont représentées par des équivalents modernes parce que certaines API (ex: `save(callback)`) ne supportent plus le callback dans les versions récentes de Mongoose.
