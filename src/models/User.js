// const mongoose = require('mongoose');
// const userSchema = new mongoose.Schema({
//   username: String,
//   passwordHash: String,
//   role: {
//   type: String,
//   enum: ['User', 'Admin', 'Agent'],
//   required: true
// },
//   attributes: {
//     region: String,
//     businessHours: {
//       start: String,
//       end: String
//     }
//   }
// });
// module.exports = mongoose.model('User', userSchema);


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  phone: { type: String, required: true },
  username: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: {
    type: String,
    enum: ['Customer', 'Admin', 'Agent'],
    required: true
  },
  attributes: {
    region: String,
    businessHours: {
      start: String,
      end: String
    }
  },
  agentProfile: {
    agencyName: String,
    commissionRate: Number,
    assignedTours: [mongoose.Schema.Types.ObjectId]
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
