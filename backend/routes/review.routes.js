const express = require('express');
const router = express.Router();
const { createReview, getKitchenReviews } = require('../controllers/review.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

// @route   GET  /api/reviews/kitchen/:kitchenId  - Public
// @route   POST /api/reviews                      - Customer only
router.get('/kitchen/:kitchenId', getKitchenReviews);
router.post('/', protect, authorize('customer'), createReview);

module.exports = router;
