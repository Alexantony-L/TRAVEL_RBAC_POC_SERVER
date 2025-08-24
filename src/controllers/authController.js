const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../utils/tokenUtils');
const { createUser,updateUser,getUserById,getUsers } = require('../services/userService');
const register = async (req, res) => {
  try {
    const user = await createUser(req.body);
     const token = generateToken(user);
    res.status(201).json({ message: 'User registered', token,role:user.role });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).send('Invalid credentials');
  }
  const token = generateToken(user);
  res.json({ token,role:user.role });
};

const updateUserProfile=async(req,res)=>{
  if(req.user._id.toString()!==req.params.id && req.user.role!=='Admin'){
    return res.status(403).send('Forbidden');
  }
  try{
    const updatedUser=await updateUser(req.params.id,req.body);
    res.json({message:'User updated',updatedUser});
  }catch(err){
    res.status(400).json({error:err.message});
  }
}

const getProfile = async (req, res) => { 
    if(req.user._id.toString()!==req.params.id && req.user.role!=='Admin'){
    return res.status(403).send('Forbidden');
  }
    try{
    const user=await getUserById(req.params.id);
    res.json({user});
  }catch(err){
    res.status(400).json({error:err.message});
  }
}

const getallusers=async(req,res)=>{
      if( req.user.role!=='Admin'){
    return res.status(403).send('Forbidden');
  }
  try{

    const users=await getUsers();
    res.json({users});
  }catch(err){
    res.status(400).json({error:err.message});
  }
}
module.exports = { login ,register,updateUserProfile,getProfile,getallusers};
