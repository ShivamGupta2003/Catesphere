const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Register route
router.post('/register', authController.register);

// Verify OTP route
router.post('/verify-otp', authController.verifyOTP);

// Login route
router.post('/login', authController.login);

// Google login route (Google OAuth)
router.post('/google-login', authController.googleLogin);


// Send OTP for forgot Password
router.post('/forgot-password-send-otp', authController.forgotPasswordSendOTP);

// Verify OTP and Change Password
router.post('/forgot-password-verify-otp-change-password', authController.forgotPasswordVerifyOTPChangePassword);

module.exports = router;
