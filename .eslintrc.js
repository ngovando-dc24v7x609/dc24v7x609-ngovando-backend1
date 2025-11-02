module.exports = {
  env: {
    node: true,       // Cho phép dùng Node.js
    commonjs: true,   // Cho phép dùng require/exports
    es2021: true,     // Hỗ trợ cú pháp ES2021
  },
  extends: ['eslint:recommended', 'prettier'],
};