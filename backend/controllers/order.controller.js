const asyncHandler = require('../utils/asyncHandler');
const Order = require('../models/Order');
const Kitchen = require('../models/Kitchen');
const Notification = require('../models/Notification');

// Status → notification type mapping
const STATUS_NOTIFICATION = {
    confirmed: { type: 'order_confirmed', title: 'Order Confirmed', message: 'Your tiffin order has been confirmed.' },
    preparing: { type: 'order_preparing', title: 'Preparing Your Meal', message: 'The kitchen is preparing your tiffin.' },
    out_for_delivery: { type: 'order_out_for_delivery', title: 'Out for Delivery', message: 'Your tiffin is on the way!' },
    delivered: { type: 'order_delivered', title: 'Delivered!', message: 'Your tiffin has been delivered. Enjoy your meal!' },
    cancelled: { type: 'order_cancelled', title: 'Order Cancelled', message: 'Your tiffin order has been cancelled.' },
};

// @desc    Get customer's order history
// @route   GET /api/orders/my
// @access  Private (customer)
const getMyOrders = asyncHandler(async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = { customer: req.user._id };
    if (status) filter.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
        .populate('kitchen', 'name image city area')
        .populate('items.menuItem', 'name image')
        .sort({ deliveryDate: -1 })
        .skip(skip)
        .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), orders });
});

// @desc    Get all orders for maker's kitchen (today's + upcoming)
// @route   GET /api/orders/kitchen
// @access  Private (maker)
const getKitchenOrders = asyncHandler(async (req, res) => {
    const kitchen = await Kitchen.findOne({ owner: req.user._id });
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'Kitchen not found' });
    }

    const { date, status } = req.query;
    const filter = { kitchen: kitchen._id };
    if (status) filter.status = status;
    if (date) {
        const d = new Date(date);
        filter.deliveryDate = { $gte: d, $lt: new Date(d.getTime() + 86400000) };
    }

    const orders = await Order.find(filter)
        .populate('customer', 'name phone avatar')
        .populate('items.menuItem', 'name')
        .sort({ deliveryDate: 1 });

    res.status(200).json({ success: true, count: orders.length, orders });
});

// @desc    Get delivery partner's assigned orders
// @route   GET /api/orders/delivery
// @access  Private (delivery)
const getDeliveryOrders = asyncHandler(async (req, res) => {
    const { status } = req.query;
    const filter = { deliveryPartner: req.user._id };
    if (status) filter.status = status;
    else filter.status = { $in: ['out_for_delivery', 'delivered'] };

    const orders = await Order.find(filter)
        .populate('customer', 'name phone')
        .populate('kitchen', 'name area city')
        .sort({ deliveryDate: 1 });

    res.status(200).json({ success: true, count: orders.length, orders });
});

// @desc    Get a single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id)
        .populate('customer', 'name phone avatar')
        .populate('kitchen', 'name image city area owner')
        .populate('deliveryPartner', 'name phone')
        .populate('items.menuItem', 'name image');

    if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const isCustomer = order.customer._id.toString() === req.user._id.toString();
    const isMaker = order.kitchen.owner.toString() === req.user._id.toString();
    const isDelivery = order.deliveryPartner && order.deliveryPartner._id.toString() === req.user._id.toString();

    if (!isCustomer && !isMaker && !isDelivery) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({ success: true, order });
});

// @desc    Update order status (maker or delivery partner)
// @route   PUT /api/orders/:id/status
// @access  Private (maker, delivery)
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { status, deliveryPartnerId } = req.body;

    const validStatuses = ['confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const order = await Order.findById(req.params.id).populate('kitchen');
    if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update status and relevant timestamp
    order.status = status;
    if (status === 'confirmed') order.confirmedAt = new Date();
    if (status === 'preparing') order.preparedAt = new Date();
    if (status === 'out_for_delivery') {
        order.pickedUpAt = new Date();
        if (deliveryPartnerId) order.deliveryPartner = deliveryPartnerId;
    }
    if (status === 'delivered') order.deliveredAt = new Date();
    if (status === 'cancelled') {
        order.cancelledAt = new Date();
        order.cancellationReason = req.body.reason || '';
    }

    await order.save();

    // Notify customer
    const notif = STATUS_NOTIFICATION[status];
    if (notif) {
        await Notification.create({
            recipient: order.customer,
            type: notif.type,
            title: notif.title,
            message: notif.message,
            relatedOrder: order._id,
        });
    }

    res.status(200).json({ success: true, order });
});

// @desc    Create a new one-time order
// @route   POST /api/orders
// @access  Private (customer)
const createOrder = asyncHandler(async (req, res) => {
    const {
        kitchenId,
        items,
        deliveryDate,
        mealType,
        address,
        totalAmount,
        specialInstructions
    } = req.body;

    const kitchen = await Kitchen.findById(kitchenId);
    if (!kitchen || !kitchen.isActive) {
        return res.status(404).json({ success: false, message: 'Kitchen not found or inactive' });
    }

    const order = await Order.create({
        customer: req.user._id,
        kitchen: kitchenId,
        items,
        deliveryDate: new Date(deliveryDate),
        mealType: mealType || 'Lunch',
        address,
        totalAmount,
        specialInstructions,
        status: 'pending'
    });

    // Notify maker
    await Notification.create({
        recipient: kitchen.owner,
        type: 'order_confirmed',
        title: 'New Order Received',
        message: `You have a new one-time order from a customer for ${new Date(deliveryDate).toDateString()}.`,
        relatedOrder: order._id,
    });

    res.status(201).json({ success: true, order });
});

module.exports = { createOrder, getMyOrders, getKitchenOrders, getDeliveryOrders, getOrderById, updateOrderStatus };
