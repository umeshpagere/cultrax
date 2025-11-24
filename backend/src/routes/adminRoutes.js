const express = require('express');
const { getStats, seedSamples } = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/stats', getStats);
router.post('/seed', seedSamples);

module.exports = router;


