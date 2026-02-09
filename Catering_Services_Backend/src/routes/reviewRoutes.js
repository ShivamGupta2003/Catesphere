const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const reviewController = require('../controllers/reviewController');


// Get user profile (protected route)
router.post('/', authMiddleware, reviewController.addReview);


module.exports = router; 