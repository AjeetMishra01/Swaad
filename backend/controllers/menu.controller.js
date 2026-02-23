const asyncHandler = require('../utils/asyncHandler');
const MenuItem = require('../models/MenuItem');
const Kitchen = require('../models/Kitchen');

// @desc    Get all menu items for a kitchen
// @route   GET /api/menu/kitchen/:kitchenId
// @access  Public
const getMenuByKitchen = asyncHandler(async (req, res) => {
    const { category, isVeg, isAvailable } = req.query;
    const filter = { kitchen: req.params.kitchenId };

    if (category) filter.category = category;
    if (isVeg !== undefined) filter.isVeg = isVeg === 'true';
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';
    else filter.isAvailable = true; // default: only available items

    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    res.status(200).json({ success: true, count: items.length, items });
});

// @desc    Add a menu item to maker's kitchen
// @route   POST /api/menu
// @access  Private (maker)
const addMenuItem = asyncHandler(async (req, res) => {
    // Verify the kitchen belongs to this maker
    const kitchen = await Kitchen.findOne({ owner: req.user._id });
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'Create your kitchen profile first' });
    }

    const item = await MenuItem.create({ ...req.body, kitchen: kitchen._id });
    res.status(201).json({ success: true, item });
});

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private (maker, owner)
const updateMenuItem = asyncHandler(async (req, res) => {
    let item = await MenuItem.findById(req.params.id).populate('kitchen');
    if (!item) {
        return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    if (item.kitchen.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, item });
});

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private (maker, owner)
const deleteMenuItem = asyncHandler(async (req, res) => {
    const item = await MenuItem.findById(req.params.id).populate('kitchen');
    if (!item) {
        return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    if (item.kitchen.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await item.deleteOne();
    res.status(200).json({ success: true, message: 'Menu item removed' });
});

module.exports = { getMenuByKitchen, addMenuItem, updateMenuItem, deleteMenuItem };
