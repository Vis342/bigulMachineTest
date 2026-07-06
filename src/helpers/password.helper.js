const bcrypt = require('bcrypt');

const hashPassword = async (password) => bcrypt.hash(password, 12);
const comparePassword = async (plain, hash) => bcrypt.compare(plain, hash);

module.exports = {
  hashPassword,
  comparePassword
};
