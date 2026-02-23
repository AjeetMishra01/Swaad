const mongoose = require('mongoose');

const operatingHoursSchema = new mongoose.Schema({
    day: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    isOpen: { type: Boolean, default: true },
    openTime: { type: String, default: '08:00' },  // HH:MM
    closeTime: { type: String, default: '21:00' }, // HH:MM
});

const kitchenSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        name: {
            type: String,
            required: [true, 'Kitchen name is required'],
            trim: true,
        },
        description: {
            type: String,
            trim: true,
            default: '',
        },
        image: {
            type: String,
            default: '',
        },
        cuisineTypes: {
            type: [String], // e.g. ['North Indian', 'Rajasthani']
            default: [],
        },
        mealTypes: {
            type: [String],
            enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
            default: ['Lunch'],
        },
        // Pricing (starting price for monthly plan)
        startingPrice: {
            type: Number,
            default: 0,
        },
        // Location
        city: { type: String, required: true },
        area: { type: String, required: true },
        pincode: { type: String },
        deliveryRadius: {
            type: Number, // in km
            default: 5,
        },
        // Ratings (computed from reviews)
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalReviews: {
            type: Number,
            default: 0,
        },
        operatingHours: [operatingHoursSchema],
        isActive: {
            type: Boolean,
            default: true,
        },
        isVegOnly: {
            type: Boolean,
            default: false,
        },
        // Subscription plans offered
        plans: [
            {
                type: { type: String, enum: ['weekly', 'monthly'], required: true },
                price: { type: Number, required: true },
                features: [String],
            },
        ],
    },
    { timestamps: true }
);

// Index for location-based queries
kitchenSchema.index({ city: 1, area: 1 });
kitchenSchema.index({ rating: -1 });

module.exports = mongoose.model('Kitchen', kitchenSchema);
