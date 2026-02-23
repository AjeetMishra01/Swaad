const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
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
        planType: {
            type: String,
            enum: ['weekly', 'monthly'],
            required: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        status: {
            type: String,
            enum: ['active', 'paused', 'cancelled', 'expired'],
            default: 'active',
        },
        // Days customer wants delivery
        deliveryDays: {
            type: [String],
            enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        },
        // Meal type preference
        mealType: {
            type: String,
            enum: ['Breakfast', 'Lunch', 'Dinner'],
            default: 'Lunch',
        },
        // Weekly meal customization (day -> menuItem id or dish name)
        weeklySchedule: {
            type: Map,
            of: String,
            default: {},
        },
        // Delivery address (snapshot at time of subscription)
        deliveryAddress: {
            label: String,
            street: String,
            city: String,
            state: String,
            pincode: String,
        },
        // Payment
        pricePaid: {
            type: Number,
            required: true,
        },
        paymentMethod: {
            type: String,
            enum: ['card', 'upi', 'netbanking', 'cash'],
            default: 'upi',
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'failed', 'refunded'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

subscriptionSchema.index({ customer: 1, status: 1 });
subscriptionSchema.index({ kitchen: 1, status: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema);
