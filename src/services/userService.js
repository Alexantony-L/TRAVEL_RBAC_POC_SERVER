const User = require('../models/User');
const bcrypt = require('bcryptjs');

const createUser = async (data) => {
  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = new User({ ...data, passwordHash });
  return await user.save();
};
const updateUser=async(id,data)=>{
    const updatedUser = await User.findByIdAndUpdate(id,data, { new: true });
  return updatedUser
}

const getUserById = async (id) => {
  try {
    const user = await User.findById(id).select('-password');
    if (!user) return { error: 'User not found' }

  } catch (err) {
     return { error: 'User not found' }
  }
}
const getUsers=async()=>{
 return await User.find({ role: 'Customer' })
  .select('username role ');

}
module.exports = { createUser ,updateUser,getUserById,getUsers};
