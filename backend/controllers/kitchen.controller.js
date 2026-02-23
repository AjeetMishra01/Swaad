const asyncHandler = require('../utils/asyncHandler');
const Kitchen = require('../models/Kitchen');

// @desc    Get all active kitchens (with optional search/filter)
// @route   GET /api/kitchens
// @access  Public
const getKitchens = asyncHandler(async (req, res) => {
    const { city, cuisine, mealType, minRating, search, page = 1, limit = 12 } = req.query;

    const filter = { isActive: true };

    if (city) filter.city = new RegExp(city, 'i');
    if (cuisine) filter.cuisineTypes = { $in: [new RegExp(cuisine, 'i')] };
    if (mealType) filter.mealTypes = { $in: [mealType] };
    if (minRating) filter.rating = { $gte: parseFloat(minRating) };
    if (search) {
        filter.$or = [
            { name: new RegExp(search, 'i') },
            { description: new RegExp(search, 'i') },
            { cuisineTypes: { $in: [new RegExp(search, 'i')] } },
        ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Kitchen.countDocuments(filter);
    const kitchens = await Kitchen.find(filter)
        .populate('owner', 'name avatar')
        .sort({ rating: -1 })
        .skip(skip)
        .limit(parseInt(limit));

    res.status(200).json({
        success: true,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        kitchens,
    });
});

// @desc    Get single kitchen by ID
// @route   GET /api/kitchens/:id
// @access  Public
const getKitchenById = asyncHandler(async (req, res) => {
    const kitchen = await Kitchen.findById(req.params.id).populate('owner', 'name avatar phone');
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'Kitchen not found' });
    }
    res.status(200).json({ success: true, kitchen });
});

// @desc    Get the logged-in maker's kitchen
// @route   GET /api/kitchens/maker/mine
// @access  Private (maker)
const getMyKitchen = asyncHandler(async (req, res) => {
    const kitchen = await Kitchen.findOne({ owner: req.user._id });
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'You have not created a kitchen yet' });
    }
    res.status(200).json({ success: true, kitchen });
});

// @desc    Create a kitchen profile
// @route   POST /api/kitchens
// @access  Private (maker)
const createKitchen = asyncHandler(async (req, res) => {
    // One kitchen per maker
    const existing = await Kitchen.findOne({ owner: req.user._id });
    if (existing) {
        return res.status(400).json({ success: false, message: 'You already have a kitchen. Use PUT to update it.' });
    }

    const kitchen = await Kitchen.create({ ...req.body, owner: req.user._id });
    res.status(201).json({ success: true, kitchen });
});

// @desc    Update kitchen profile
// @route   PUT /api/kitchens/:id
// @access  Private (maker, owner only)
const updateKitchen = asyncHandler(async (req, res) => {
    let kitchen = await Kitchen.findById(req.params.id);
    if (!kitchen) {
        return res.status(404).json({ success: false, message: 'Kitchen not found' });
    }
    if (kitchen.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized to update this kitchen' });
    }

    kitchen = await Kitchen.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, kitchen });
});

module.exports = { getKitchens, getKitchenById, getMyKitchen, createKitchen, updateKitchen };
