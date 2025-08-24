const { createBooking,getBookingById,DeleteBooking } = require('../services/bookingService');
const Booking = require('../models/Booking');

const create = async (req, res) => {
  const booking = await createBooking({ ...req.body, customerId: req.user.id });
  res.json(booking);
};

const viewOwnBookings = async (req, res) => {
  const bookings = await getBookingById( req.user.id );
  res.json(bookings);
};

const cancelOwnBooking = async (req, res) => {
    const bookings = await DeleteBooking(req.params.id,req.user.id );
  res.json(bookings);

};

module.exports = { create,viewOwnBookings,cancelOwnBooking };
