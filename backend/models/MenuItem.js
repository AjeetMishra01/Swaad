const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
    {
        kitchen: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Kitchen',
            required: true,
        },
        name: {
            type: String,
            required: [true, 'Item name is required'],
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
        category: {
            type: String,
            enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Dessert'],
            required: true,
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: 0,
        },
        isVeg: {
            type: Boolean,
            default: true,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
        // Days this item is served (for weekly rotation)
        servedOn: {
            type: [String],
            enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        },
        // Nutritional info (optional)
        calories: { type: Number },
        allergens: { type: [String], default: [] },
    },
    { timestamps: true }
);

menuItemSchema.index({ kitchen: 1, category: 1 });
menuItemSchema.index({ kitchen: 1, isAvailable: 1 });

module.exports = mongoose.model('MenuItem', menuItemSchema);
