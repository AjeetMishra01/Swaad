const express = require('express');
const router = express.Router();
const {
    getKitchens,
    getKitchenById,
    createKitchen,
    updateKitchen,
    getMyKitchen,
} = require('../controllers/kitchen.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

// @route   GET  /api/kitchens        - Browse all active kitchens (public)
// @route   GET  /api/kitchens/:id    - Get single kitchen details (public)
router.get('/', getKitchens);
router.get('/:id', getKitchenById);

// Maker-only routes
// @route   GET  /api/kitchens/maker/mine  - Get maker's own kitchen
// @route   POST /api/kitchens             - Create kitchen profile
// @route   PUT  /api/kitchens/:id         - Update kitchen profile
router.get('/maker/mine', protect, authorize('maker'), getMyKitchen);
router.post('/', protect, authorize('maker'), createKitchen);
router.put('/:id', protect, authorize('maker'), updateKitchen);

module.exports = router;
