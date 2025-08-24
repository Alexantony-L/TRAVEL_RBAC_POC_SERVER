const Booking = require('../models/Booking');

const createBooking = async (data) => {

  console.log(data);
  const booking = new Booking(data);
  return await booking.save();
};
const getBookingById = async (id) => {
  return await Booking.find({ customerId: id }).populate('tourPackageId');
};
   
const DeleteBooking = async (id,customerId) => {
  console.log(id,customerId); 
  const booking = await Booking.findById({_id:id});
  if (!booking || booking.customerId.toString() !==customerId.toString()) {
    return 'Forbidden'
  }
  booking.status = 'Cancelled';
  await booking.save();
  return 'Booking cancelled'
}
module.exports = { createBooking,getBookingById ,DeleteBooking};
