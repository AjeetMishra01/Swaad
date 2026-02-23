const express = require('express');
const router = express.Router();
const { register, login, getMe, logout } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', register);

// @route   POST /api/auth/login
// @desc    Login user & return JWT
// @access  Public
router.post('/login', login);

// @route   GET /api/auth/me
// @desc    Get currently logged-in user
// @access  Private
router.get('/me', protect, getMe);

// @route   POST /api/auth/logout
// @desc    Logout (client-side token removal; server-side for future blacklisting)
// @access  Private
router.post('/logout', protect, logout);

module.exports = router;
