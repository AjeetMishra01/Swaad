const express = require('express');
const router = express.Router();
const { getNotifications, markAsRead, markAllAsRead } = require('../controllers/notification.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

// @route   GET  /api/notifications           - Get all notifications for user
// @route   PUT  /api/notifications/read-all  - Mark all as read
// @route   PUT  /api/notifications/:id/read  - Mark single as read
router.get('/', getNotifications);
router.put('/read-all', markAllAsRead);
router.put('/:id/read', markAsRead);

module.exports = router;
