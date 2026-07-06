require('dotenv').config();

module.exports = {
  secret: process.env.JWT_SECRET || 'supersecret',
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES || '7d'
};
