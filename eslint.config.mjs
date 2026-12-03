import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default defineConfig([
  {
    ignores: [
      'playwright-report/',
      'test-results/',
      'blob-report/',
      'playwright/.auth/',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  { ...playwright.configs['flat/recommended'], files: ['tests/**'] },
  prettier,
]);
