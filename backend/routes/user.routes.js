const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getAddresses, addAddress, deleteAddress } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');

// All user routes require authentication
router.use(protect);

// @route   GET  /api/users/profile
// @route   PUT  /api/users/profile
router.route('/profile').get(getProfile).put(updateProfile);

// @route   GET  /api/users/addresses
// @route   POST /api/users/addresses
router.route('/addresses').get(getAddresses).post(addAddress);

// @route   DELETE /api/users/addresses/:addressId
router.delete('/addresses/:addressId', deleteAddress);

module.exports = router;
