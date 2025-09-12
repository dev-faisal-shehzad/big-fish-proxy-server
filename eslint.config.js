import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintPluginSimpleImportSort from 'eslint-plugin-simple-import-sort'
import eslintPluginImport from 'eslint-plugin-import'
import eslintPluginSecurity from 'eslint-plugin-security'
import globals from 'globals' 

export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'public/**',
      'docs/**',
      'logs/**',
      'tmp/**',
      '.vercel/**',
      'package.json',
      'package-lock.json',
      '.vscode/**',
      '.eslintrc.json',
      '.env.sample',
      '.env.docker',
      '.env',
      'docker.env',
      'docker.env.example',
      '.dockerignore',
      '.prettierignore',
      '.prettier',
      '.eslintignore',
      '.repl_history',
      'vercel.json'
    ]
  },
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2021,
        process: 'readonly',
        console: 'readonly',
        global: 'readonly',
        URL: 'readonly'
      }
    },
    plugins: {
      prettier: eslintPluginPrettier,
      import: eslintPluginImport,
      security: eslintPluginSecurity,
      'simple-import-sort': eslintPluginSimpleImportSort
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'prettier/prettier': ['error', {}, { usePrettierrc: true }],
      'no-console': 'off',
      'no-undef': ['error', { typeof: false, typeofGlobals: { process: true, console: true } }],
      'linebreak-style': 0,
      'no-class-assign': 0,
      'no-prototype-builtins': 0,
      'no-undef': 'error',
      'max-len': 'off',
      'operator-linebreak': ['error', 'after'],
      'implicit-arrow-linebreak': 'off',
      'function-paren-newline': 'off',
      'object-curly-newline': 'off',
      'simple-import-sort/exports': 'error',
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error'
    }
  }
]