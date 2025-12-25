module.exports = {
  ignores: ["node_modules/", ".env"],
  languageOptions: {
    ecmaVersion: 2021,
    sourceType: "script",
  },
  rules: {
    "no-unused-vars": ["warn"],
    "no-console": ["off"],
  },
};