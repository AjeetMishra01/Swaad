const express = require('express');
const router = express.Router();
const {
    createSubscription,
    getMySubscriptions,
    getSubscriptionById,
    cancelSubscription,
    getKitchenSubscribers,
} = require('../controllers/subscription.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(protect);

// Customer routes
router.post('/', authorize('customer'), createSubscription);
router.get('/my', authorize('customer'), getMySubscriptions);
router.get('/:id', getSubscriptionById);
router.put('/:id/cancel', authorize('customer'), cancelSubscription);

// Maker route
router.get('/kitchen/subscribers', authorize('maker'), getKitchenSubscribers);

module.exports = router;
