// https://docs.expo.dev/guides/using-eslint/
// Usa as regras recomendadas pelo Expo e ignora a pasta de saída da compilação.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
]);
