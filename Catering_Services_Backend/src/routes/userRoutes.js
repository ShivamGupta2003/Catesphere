const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Get user profile (protected route)
router.get('/profile', authMiddleware, userController.getProfile);

// Update user details
router.put('/profile', authMiddleware, userController.updateProfile);

router.get('/address', authMiddleware, userController.getAddresses);

router.post('/address', authMiddleware, userController.registerAddress);

router.get('/saved-service', authMiddleware, userController.isServiceSaved);

router.post('/saved-service', authMiddleware, userController.saveService);

router.get('/saved-services', authMiddleware, userController.getSavedServices);


module.exports = router;