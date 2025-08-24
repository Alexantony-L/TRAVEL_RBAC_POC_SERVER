const mongoose = require('mongoose');
const tourPackageSchema = new mongoose.Schema({
  title: String,
  description: String,
  region: String,
  price: Number,
  travelAgents: [mongoose.Schema.Types.ObjectId] 
});
module.exports = mongoose.model('TourPackage', tourPackageSchema);
