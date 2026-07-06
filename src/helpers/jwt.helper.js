const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");

const generateAccessToken = (payload) =>
  jwt.sign(payload, jwtConfig.secret, { expiresIn: jwtConfig.accessExpiresIn });
const generateRefreshToken = (payload) =>
  jwt.sign(payload, jwtConfig.secret, {
    expiresIn: jwtConfig.refreshExpiresIn,
  });
const verifyToken = (token) => jwt.verify(token, jwtConfig.secret);

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
};
