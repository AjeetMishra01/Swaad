const express = require('express');
const router = express.Router();
const {
    createOrder,
    getMyOrders,
    getKitchenOrders,
    getDeliveryOrders,
    updateOrderStatus,
    getOrderById,
} = require('../controllers/order.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(protect);

// Customer: view own order history
router.get('/my', authorize('customer'), getMyOrders);

// Customer: create new one-time order
router.post('/', authorize('customer'), createOrder);

// Maker: view orders for their kitchen
router.get('/kitchen', authorize('maker'), getKitchenOrders);

// Delivery partner: view assigned deliveries
router.get('/delivery', authorize('delivery'), getDeliveryOrders);

// Any authenticated user can view a specific order (ownership checked in controller)
router.get('/:id', getOrderById);

// Maker or delivery partner can update order status
router.put('/:id/status', authorize('maker', 'delivery'), updateOrderStatus);

module.exports = router;
