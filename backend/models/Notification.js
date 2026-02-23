const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
    {
        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        type: {
            type: String,
            enum: [
                'order_confirmed',
                'order_preparing',
                'order_out_for_delivery',
                'order_delivered',
                'order_cancelled',
                'subscription_created',
                'subscription_expiring',
                'subscription_expired',
                'subscription_renewed',
                'payment_success',
                'payment_failed',
                'new_review',
                'promo',
                'system',
            ],
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        // Optional reference to related document
        relatedOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
        relatedSubscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
        isRead: {
            type: Boolean,
            default: false,
        },
        readAt: Date,
    },
    { timestamps: true }
);

notificationSchema.index({ recipient: 1, isRead: 1 });
notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
