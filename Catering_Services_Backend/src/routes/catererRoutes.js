const express = require('express');
const router = express.Router();
const catererController = require('../controllers/catererController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../config/multerConfig');


// Register as a service provider (Caterer)
router.post('/register', authMiddleware, catererController.registerCaterer);

// Add a new service
router.post('/add-service', authMiddleware, catererController.addService);

// Get all services of a caterer
router.get('/my-services', authMiddleware, catererController.getMyServices);


// Upload images for a service
router.post('/upload-image', authMiddleware, upload.single("image"), catererController.uploadServiceImages);


// Get all caterers nearby (sorted by location)
router.get('/list-caterers', catererController.listCaterers);



router.get('/services', catererController.getServicesByProvider);


router.get('/list-services', catererController.getAllServicesWithProviders);


router.get('/services/:service_id', catererController.getServiceById);


router.get('/bookings', authMiddleware, catererController.getProviderBookings);


router.post('/send-payment-request', authMiddleware, catererController.sendPaymentRequest);


module.exports = router;