const express = require('express');
const router = express.Router();
const { getMenuByKitchen, addMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menu.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

// @route   GET /api/menu/kitchen/:kitchenId  - Public: view menu
router.get('/kitchen/:kitchenId', getMenuByKitchen);

// Maker-only
// @route   POST   /api/menu        - Add menu item
// @route   PUT    /api/menu/:id    - Update menu item
// @route   DELETE /api/menu/:id    - Delete menu item
router.post('/', protect, authorize('maker'), addMenuItem);
router.put('/:id', protect, authorize('maker'), updateMenuItem);
router.delete('/:id', protect, authorize('maker'), deleteMenuItem);

module.exports = router;
