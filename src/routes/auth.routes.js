const express = require('express');
const authController = require('../controllers/auth.controller');
const otpController = require('../controllers/otp.controller');
const validate = require('../middlewares/validation.middleware');
const { registerRules, loginRules } = require('../validators/auth.validator');
const { sendOtpRules, verifyOtpRules } = require('../validators/otp.validator');

const router = express.Router();

router.post('/register', validate(registerRules), authController.register);
router.post('/login', validate(loginRules), authController.login);
router.post('/send-otp', validate(sendOtpRules), otpController.sendOtp);
router.post('/verify-otp', validate(verifyOtpRules), otpController.verifyOtp);

module.exports = router;
