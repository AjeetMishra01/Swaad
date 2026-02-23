const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        subscription: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subscription',
        },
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
        deliveryPartner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },
        // Scheduled delivery date (one per day per subscription)
        deliveryDate: {
            type: Date,
            required: true,
        },
        mealType: {
            type: String,
            enum: ['Breakfast', 'Lunch', 'Dinner'],
            default: 'Lunch',
        },
        // Snapshot of items in this order
        items: [
            {
                menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
                name: String,
                quantity: { type: Number, default: 1 },
                price: Number,
            },
        ],
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
            default: 'pending',
        },
        // Delivery address (snapshot)
        deliveryAddress: {
            label: String,
            street: String,
            city: String,
            state: String,
            pincode: String,
        },
        // Timestamps for status changes
        confirmedAt: Date,
        preparedAt: Date,
        pickedUpAt: Date,
        deliveredAt: Date,
        cancelledAt: Date,
        cancellationReason: String,
        // OTP for delivery confirmation
        deliveryOtp: String,
        totalAmount: {
            type: Number,
            default: 0,
        },
        specialInstructions: {
            type: String,
            default: '',
        },
    },
    { timestamps: true }
);

orderSchema.index({ customer: 1, deliveryDate: -1 });
orderSchema.index({ kitchen: 1, deliveryDate: 1 });
orderSchema.index({ deliveryPartner: 1, status: 1 });
orderSchema.index({ status: 1 });

module.exports = mongoose.model('Order', orderSchema);
