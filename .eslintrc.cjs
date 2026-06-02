module.exports = {
  env: {
    node: true,
    es2022: true,
    jest: true,
  },
  extends: ['airbnb-base'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'no-underscore-dangle': ['error', { allow: ['created_at', 'updated_at', 'user_id', 'due_date', 'password_hash'] }],
    'import/extensions': ['error', 'always', { js: 'always', ignorePackages: true }],
    'import/prefer-default-export': 'off',
    'consistent-return': 'off',
    'no-console': 'off',
  },
};
