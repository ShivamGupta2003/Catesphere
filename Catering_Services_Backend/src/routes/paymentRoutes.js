const express = require("express");
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const paymentController = require('../controllers/paymentController');


// ✅ Generate Paytm Transaction Token
router.post("/initiate", authMiddleware, paymentController.initiatePayment);

// ✅ Handle Paytm Callback
router.post("/callback", authMiddleware, paymentController.paymentCallback);

module.exports = router;
