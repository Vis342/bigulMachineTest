const { body } = require('express-validator');

const sendOtpRules = [
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Valid email is required')
];

const verifyOtpRules = [
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Valid email is required'),
  body('otp')
    .trim()
    .isLength({ min: 6, max: 6 })
    .isNumeric()
    .withMessage('OTP must be a 6 digit code')
];

module.exports = {
  sendOtpRules,
  verifyOtpRules
};
