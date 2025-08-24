const User = require("../models/User");
const TourPackage = require("../models/TourPackage");
const Booking = require("../models/Booking")
const bcrypt = require("bcryptjs");

const createAgent = async (data) => {
  data.agentProfile = data.agentProfile || {
    agencyName: "",
    commissionRate: 0,
    assignedTours: [],
  };
  const passwordHash = await bcrypt.hash(data.password, 10);
  const agent = new User({ ...data, passwordHash });
  return await agent.save();
};

const fetchAgents = async (filters = {}) => {
  const query = { role: "Agent" };

  if (filters.region) query["attributes.region"] = filters.region;
  if (filters.agencyName)
    query["agentProfile.agencyName"] = {
      $regex: filters.agencyName,
      $options: "i",
    };

  return await User.find(query).select(
    "username attributes.region agentProfile.agencyName _id"
  );
};

const fetchAssignedList = async (agentId) => {
  if (!agentId) throw new Error("Agent ID is required");
  const agent = await User.findById(agentId).populate(
    "agentProfile.assignedTours"
  );
  if (!agent || agent.role !== "Agent") throw new Error("Agent not found");
  if (agent.agentProfile.assignedTours.length === 0) return [];
  const assignedTours = Array.isArray(agent?.agentProfile?.assignedTours)
    ? agent.agentProfile.assignedTours
    : [];
  const list = await TourPackage.find({
    _id: { $in: assignedTours },
  }).select("title description price region");
  return list;
};
const fetchbookingList = async (agentId) => {
  if (!agentId) throw new Error("Agent ID is required");
  const agent = await User.findById(agentId).populate(
    "agentProfile.assignedTours"
  );
  if (!agent || agent.role !== "Agent") throw new Error("Agent not found");
  if (agent.agentProfile.assignedTours.length === 0) return [];
  const assignedToursids = Array.isArray(agent?.agentProfile?.assignedTours)
    ? agent.agentProfile.assignedTours
    : [];
  const list = await Booking.find({
    tourPackageId: { $in: assignedToursids },
  }).populate({
      path: "customerId",
      select: "firstname lastname phone",
    })  .populate({
      path: "tourPackageId",
      select: "title description price region",
    })
  return list;
};



const assignTourToAgent = async (tourId, agentId) => {
  const agent = await User.findById(agentId);
  const tour = await TourPackage.findById(tourId);

  if (!agent || !tour) throw new Error("Agent or Tour not found");
  if (agent.role !== "Agent") throw new Error("User is not an agent");

  if (!agent.agentProfile) {
    agent.agentProfile = { assignedTours: [] };
  }

  const assignedTours = agent.agentProfile.assignedTours || [];
  if (!assignedTours.includes(tourId)) {
    assignedTours.push(tourId);
    agent.agentProfile.assignedTours = assignedTours;
    await agent.save();
  }

  if (!tour.travelAgents.includes(agentId)) {
    tour.travelAgents.push(agentId);
    await tour.save();
  }

  return agent;
};

module.exports = {
  createAgent,
  fetchAgents,
  assignTourToAgent,
  fetchAssignedList,
  fetchbookingList
};
