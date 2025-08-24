const TourPackage = require("../models/TourPackage");
const User = require("../models/User");
const createTourPackage = async (tourData) => {
  const tour = new TourPackage(tourData);
  return await tour.save();
};
const getAllTourPackages = async (country) => {
    if(country==='all'){
  return await TourPackage.find().populate("travelAgents", "name email");
    }else{
  return await TourPackage.find({region:country}).populate("travelAgents", "name email");
    }
};
const getTourPackageById = async (id) => {
  return await TourPackage.findById(id).populate("travelAgents", "name email");
};
const tagTravelAgents = async (userid, packageids) => {
  const idsToAdd = Array.isArray(packageids) ? packageids : [packageids];

  const user = await User.findById(userid);
  if (!user) throw new Error("User not found");
  if (user.role !== "Agent") throw new Error("Only Agents can be tagged");

  if (!user.agentProfile) user.agentProfile = {};
  if (!Array.isArray(user.agentProfile.assignedTours))
    user.agentProfile.assignedTours = [];

  for (const id of idsToAdd) {
    if (user.agentProfile.assignedTours.includes(id)) {
      throw new Error(`Agent is already tagged to one the selected package`);
    }
  }

  await User.updateOne(
    { _id: userid },
    { $addToSet: { "agentProfile.assignedTours": { $each: idsToAdd } } }
  );

  return { message: "Tours tagged successfully" };
};

const updateTourPackage = async (id, updates) => {
  const tour = await TourPackage.findByIdAndUpdate(id, updates, { new: true });
  if (!tour) throw new Error("Tour package not found");
  return tour;
};

const deleteTourPackage = async (id) => {
  const tour = await TourPackage.findByIdAndDelete(id);
  if (!tour) throw new Error("Tour package not found");
  return tour;
};

module.exports = {
  createTourPackage,
  getAllTourPackages,
  getTourPackageById,
  tagTravelAgents,
  updateTourPackage,
  deleteTourPackage,
};
