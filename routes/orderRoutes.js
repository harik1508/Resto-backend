// routes/orderRoutes.js
console.log('A. [Router] Starting to load...');
const express = require('express');
const router = express.Router();
console.log('B. [Router] Requiring the controller...');

const orderController = require('../controllers/orderController');
console.log('C. [Router] Controller required successfully.');

router.post('/', orderController.createOrderAndPaymentIntent);
console.log('D. [Router] POST route defined.');

module.exports = router;
console.log('E. [Router] File exported successfully.');