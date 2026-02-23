const asyncHandler = require('../utils/asyncHandler');
const Subscription = require('../models/Subscription');
const Kitchen = require('../models/Kitchen');
const Notification = require('../models/Notification');

// @desc    Create a new subscription
// @route   POST /api/subscriptions
// @access  Private (customer)
const createSubscription = asyncHandler(async (req, res) => {
    const {
        kitchenId,
        planType,
        startDate,
        deliveryDays,
        mealType,
        weeklySchedule,
        deliveryAddress,
        pricePaid,
        paymentMethod,
    } = req.body;

    const kitchen = await Kitchen.findById(kitchenId);
    if (!kitchen || !kitchen.isActive) {
        return res.status(404).json({ success: false, message: 'Kitchen not found or inactive' });
    }

    // Calculate end date
    const start = new Date(startDate);
    const end = new Date(start);
    if (planType === 'weekly') end.setDate(end.getDate() + 7);
    else end.setMonth(end.getMonth() + 1);

    const subscription = await Subscription.create({
        customer: req.user._id,
        kitchen: kitchenId,
        planType,
        startDate: start,
        endDate: end,
        deliveryDays,
        mealType,
        weeklySchedule,
        deliveryAddress,
        pricePaid,
        paymentMethod,
        paymentStatus: 'paid',
    });

    // Send notification to customer
    await Notification.create({
        recipient: req.user._id,
        type: 'subscription_created',
        title: 'Subscription Confirmed!',
        message: `Your ${planType} subscription with ${kitchen.name} starts on ${start.toDateString()}.`,
        relatedSubscription: subscription._id,
    });

    // Notify maker
    await Notification.create({
        recipient: kitchen.owner,
        type: 'subscription_created',
        title: 'New Subscriber!',
        message: `A new customer subscribed to your ${planType} plan.`,
        relatedSubscription: subscription._id,
    });

    res.status(201).json({ success: true, subscription });
});

// @desc    Get all subscriptions for logged-in customer
// @route   GET /api/subscriptions/my
// @access  Private (customer)
const getMySubscriptions = asyncHandler(async (req, res) => {
    const { status } = req.query;
    const filter = { customer: req.user._id };
    if (status) filter.status = status;

    const subscriptions = await Subscription.find(filter)
        .populate('kitchen', 'name image city area rating')
        .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: subscriptions.length, subscriptions });
});

// @desc    Get a single subscription by ID
// @route   GET /api/subscriptions/:id
// @access  Private
const getSubscriptionById = asyncHandler(async (req, res) => {
    const subscription = await Subscription.findById(req.params.id)
        .populate('kitchen', 'name image city area rating owner')
        .populate('customer', 'name email phone');

    if (!subscription) {
        return res.status(404).json({ success: false, message: 'Subscription not found' });
    }

    // Only the customer or the kitchen owner can view
    const isCustomer = subscription.customer._id.toString() === req.user._id.toString();
    const isMaker = subscription.kitchen.owner.toString() === req.user._id.toString();
    if (!isCustomer && !isMaker) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({ success: true, subscription });
});

// @desc    Cancel a subscription
// @route   PUT /api/subscriptions/:id/cancel
// @access  Private (customer)
const cancelSubscription = asyncHandler(async (req, res) => {
    const subscription = await Subscription.findById(req.params.id);
    if (!subscription) {
        return res.status(404).json({ success: false, message: 'Subscription not found' });
    }
    if (subscription.customer.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (subscription.status === 'cancelled') {
        return res.status(400).json({ success: false, message: 'Subscription already cancelled' });
    }

    subscription.status = 'cancelled';
    await subscription.save();

    res.status(200).json({ success: true, message: 'Subscription cancelled', subscription });
});

// @desc    Get all subscribers for maker's kitchen
// @route   GET /api/subscriptions/kitchen/subscribers
// @access  Private (maker)
const getKitchenSubscribers = asyncHandler(async (req, res) => {
    const kitchen = await Kitchen.findOne({ owner: req.user._id });
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'Kitchen not found' });
    }

    const subscriptions = await Subscription.find({ kitchen: kitchen._id, status: 'active' })
        .populate('customer', 'name email phone avatar')
        .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: subscriptions.length, subscriptions });
});

module.exports = {
    createSubscription,
    getMySubscriptions,
    getSubscriptionById,
    cancelSubscription,
    getKitchenSubscribers,
};
