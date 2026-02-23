const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        kitchen: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Kitchen',
            required: true,
        },
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order',
        },
        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            trim: true,
            maxlength: [500, 'Review cannot exceed 500 characters'],
        },
        // Specific aspect ratings (optional)
        tasteRating: { type: Number, min: 1, max: 5 },
        packagingRating: { type: Number, min: 1, max: 5 },
        deliveryRating: { type: Number, min: 1, max: 5 },
        // Maker's reply to the review
        reply: {
            text: String,
            repliedAt: Date,
        },
        isVisible: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

// One review per customer per order
reviewSchema.index({ customer: 1, order: 1 }, { unique: true, sparse: true });
reviewSchema.index({ kitchen: 1, rating: -1 });

// After saving a review, update kitchen's average rating
reviewSchema.post('save', async function () {
    const Kitchen = require('./Kitchen');
    const stats = await this.constructor.aggregate([
        { $match: { kitchen: this.kitchen } },
        { $group: { _id: '$kitchen', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);
    if (stats.length > 0) {
        await Kitchen.findByIdAndUpdate(this.kitchen, {
            rating: Math.round(stats[0].avgRating * 10) / 10,
            totalReviews: stats[0].count,
        });
    }
});

module.exports = mongoose.model('Review', reviewSchema);
