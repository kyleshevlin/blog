import eslintJs from '@eslint/js'
import eslintReact from '@eslint-react/eslint-plugin'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginAstro from 'eslint-plugin-astro'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores(['.astro/', 'dist/', 'node_modules/']),
  eslintJs.configs.recommended,
  tseslint.configs.recommended,
  eslintPluginAstro.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      sourceType: 'module',
    },
    rules: {
      /**
       * Use `any` very cautiously
       */
      '@typescript-eslint/no-explicit-any': 'warn',
      /**
       * The pattern below allows for unused vars to begin with an underscore
       */
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      /**
       * this is to ignore a complaint in the astro generated env.d.ts file
       */
      '@typescript-eslint/triple-slash-reference': 'off',
    },
  },
  {
    extends: [eslintReact.configs['recommended-typescript']],
    files: ['**/*.tsx'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      /**
       * These go beyond what eslint-plugin-react enforced and mostly flag
       * blog post demos that deliberately show the pattern being discussed
       */
      '@eslint-react/dom-no-dangerously-set-innerhtml': 'off',
      '@eslint-react/naming-convention-ref-name': 'off',
      '@eslint-react/no-array-index-key': 'off',
      '@eslint-react/purity': 'off',
      '@eslint-react/set-state-in-effect': 'off',
      '@eslint-react/use-state': 'off',
      /**
       * Only the classic hooks rules are enabled. The plugin's v7
       * `recommended` preset adds React Compiler rules this codebase wasn't
       * written against
       */
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': 'error',
    },
  },
  eslintConfigPrettier,
)
