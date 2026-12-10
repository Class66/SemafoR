import { defineConfig } from 'oxlint'

export default defineConfig({
  ignorePatterns: [
    'dist/**',
    'coverage/**',
    'vendor/**',
    'test/snapshots/**',
    '.vscode/**',
    'images/**',
    'Johnny-Five/**',
    'node_modules/**',
    'public/**'
  ],
  $schema: './node_modules/oxlint/configuration_schema.json',
  plugins: ['typescript', 'react', 'oxc', 'jsx-a11y'],
  rules: {
    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'error',
    'react/jsx-key': 'error',
    'react/no-array-index-key': 'warn',
    'react/only-export-components': ['warn', { allowConstantExport: true }]
  }
})
