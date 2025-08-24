const express = require('express');
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const {
  create,
  viewOwnBookings,
  cancelOwnBooking
} = require('../controllers/bookingController');

router.post('/', authenticate, authorizeRoles('Customer'), create);
router.get('/my', authenticate, authorizeRoles('Customer'), viewOwnBookings);
router.delete('/:id', authenticate, authorizeRoles('Customer'), cancelOwnBooking);

module.exports = router;
