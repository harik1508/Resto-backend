const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Defines the GET endpoint. When a user visits GET /api/menu,
// it will run the getAllMenuItems function.
router.get('/', menuController.getAllMenuItems);

module.exports = router;