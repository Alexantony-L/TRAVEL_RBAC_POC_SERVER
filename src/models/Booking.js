const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  customerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
 tourPackageId: { type: mongoose.Schema.Types.ObjectId, ref: 'TourPackage' },
  status: {type: String,default: 'active'},
  travelDate: String,
  numberOfAdults: Number,
  numberOfChildren: Number,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Booking', bookingSchema);
