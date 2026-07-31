const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  ...expoConfig,
  {
    ignores: ['node_modules/', '.expo/', 'dist/', 'android/', 'ios/'],
    rules: {
      // Enforce consistent imports
      'import/order': 'warn',

      // Catch potential issues
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // React Native specific
      'react-native/no-unused-styles': 'warn',
      'react-native/no-inline-styles': 'warn',
    },
  },
]);
