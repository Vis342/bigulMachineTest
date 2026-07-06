const crypto = require('crypto');

const buildOtp = () => {
  const otp = crypto.randomInt(100000, 1000000).toString();
  return otp;
};

module.exports = {
  buildOtp
};
