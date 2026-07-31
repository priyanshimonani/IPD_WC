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

      // Babel alias @/ is resolved by metro/babel
      'import/no-unresolved': 'off',
      // React Native Animated.Value in useRef is standard pattern
      'react-hooks/refs': 'off',
      // Allow standard apostrophes in JSX text
      'react/no-unescaped-entities': 'off',
      // Allow resetting state when modal closes
      'react-hooks/set-state-in-effect': 'off',
    },
  },
]);
