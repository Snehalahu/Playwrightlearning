import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default defineConfig([
  {
    files: ['**/*.ts'],

    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
    ],

    languageOptions: {
      globals: globals.node,
    },
  },

  {
    files: ['fixture/**/*.ts'],

    rules: {
      'no-empty-pattern': [
        'error',
        { allowObjectPatternsAsParameters: true },
      ],
    },
  },

  {
    ignores: [
      'node_modules/**',
      'playwright-report/**',
      'test-results/**',
      'allure-results/**',
      'allure-report/**',
      'playwright/.auth/**',
      'coverage/**',
      'dist/**',
    ],
  },
]);