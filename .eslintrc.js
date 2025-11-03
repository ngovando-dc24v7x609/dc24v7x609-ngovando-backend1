module.exports = {
  env: {
    node: true,
    commonjs: true,
    es2021: true,
  },
  extends: ['eslint:recommended', 'prettier'],
  rules: {
    // Nếu muốn thêm quy tắc ESLint tùy chỉnh thì viết ở đây, ví dụ:
    // 'no-unused-vars': 'warn',
  },
};