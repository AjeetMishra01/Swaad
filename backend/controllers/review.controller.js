const asyncHandler = require('../utils/asyncHandler');
const Review = require('../models/Review');
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const Kitchen = require('../models/Kitchen');

// @desc    Get all reviews for a kitchen
// @route   GET /api/reviews/kitchen/:kitchenId
// @access  Public
const getKitchenReviews = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const total = await Review.countDocuments({ kitchen: req.params.kitchenId, isVisible: true });
    const reviews = await Review.find({ kitchen: req.params.kitchenId, isVisible: true })
        .populate('customer', 'name avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));

    res.status(200).json({ success: true, total, reviews });
});

// @desc    Create a review for an order
// @route   POST /api/reviews
// @access  Private (customer)
const createReview = asyncHandler(async (req, res) => {
    const { orderId, kitchenId, rating, comment, tasteRating, packagingRating, deliveryRating } = req.body;

    if (!kitchenId || !rating) {
        return res.status(400).json({ success: false, message: 'Kitchen ID and rating are required' });
    }

    // Verify the order belongs to this customer and is delivered
    if (orderId) {
        const order = await Order.findById(orderId);
        if (!order || order.customer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to review this order' });
        }
        if (order.status !== 'delivered') {
            return res.status(400).json({ success: false, message: 'Can only review delivered orders' });
        }
    }

    const review = await Review.create({
        customer: req.user._id,
        kitchen: kitchenId,
        order: orderId || undefined,
        rating,
        comment,
        tasteRating,
        packagingRating,
        deliveryRating,
    });

    // Notify the maker
    const kitchen = await Kitchen.findById(kitchenId);
    if (kitchen) {
        await Notification.create({
            recipient: kitchen.owner,
            type: 'new_review',
            title: 'New Review Received',
            message: `A customer left a ${rating}-star review on your kitchen.`,
        });
    }

    res.status(201).json({ success: true, review });
});

module.exports = { getKitchenReviews, createReview };
