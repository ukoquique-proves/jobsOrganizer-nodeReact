module.exports = {
  root: true,
  ignorePatterns: [
    'dist/**',
    'server/dist/**',
    'server/.tmp/**',
    'node_modules/**',
    'server/node_modules/**',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: ['./tsconfig.json', './tsconfig.app.json', './server/tsconfig.json'],
    tsconfigRootDir: __dirname,
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  env: {
    browser: true,
    node: true,
    es6: true,
  },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:prettier/recommended',
  ],
  settings: {
    react: { version: 'detect' },
  },
  rules: {
    'prettier/prettier': ['error'],
    'react/react-in-jsx-scope': 'off',
  },
  overrides: [
    {
      files: ['server/**/*.ts'],
      env: { node: true, es6: true },
    },
    {
      files: ['src/**/*.{ts,tsx}'],
      env: { browser: true },
    },
    {
      files: ['server/prisma/seed.ts', '**/*.test.ts', '**/*.test.tsx'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-unused-vars': 'off',
      },
    },
    {
      files: [
        'server/src/application/use-cases/*.ts',
        'server/src/presentation/**/*.ts',
        'src/application/services/*.ts',
        'src/infrastructure/api/api.ts',
        'src/utils/**/*.ts',
        'src/context/**/*.tsx',
        'src/features/jobs/services/*.ts',
      ],
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
      },
    },
  ],
};
