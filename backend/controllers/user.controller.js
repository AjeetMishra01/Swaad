const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');

// @desc    Get logged-in user's profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    res.status(200).json({ success: true, user });
});

// @desc    Update logged-in user's profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
    const { name, phone, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { name, phone, avatar },
        { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, user });
});

// @desc    Get all saved addresses
// @route   GET /api/users/addresses
// @access  Private
const getAddresses = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('addresses');
    res.status(200).json({ success: true, addresses: user.addresses });
});

// @desc    Add a new address
// @route   POST /api/users/addresses
// @access  Private
const addAddress = asyncHandler(async (req, res) => {
    const { label, street, city, state, pincode, isDefault } = req.body;

    const user = await User.findById(req.user._id);

    // If this is default, unset others
    if (isDefault) {
        user.addresses.forEach((addr) => (addr.isDefault = false));
    }

    user.addresses.push({ label, street, city, state, pincode, isDefault: isDefault || false });
    await user.save();

    res.status(201).json({ success: true, addresses: user.addresses });
});

// @desc    Delete an address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
const deleteAddress = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    user.addresses = user.addresses.filter(
        (addr) => addr._id.toString() !== req.params.addressId
    );
    await user.save();

    res.status(200).json({ success: true, addresses: user.addresses });
});

module.exports = { getProfile, updateProfile, getAddresses, addAddress, deleteAddress };
