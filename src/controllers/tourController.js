const TourPackage = require("../models/TourPackage");
const {
  createTourPackage,
  getAllTourPackages,
  tagTravelAgents,
  updateTourPackage,
  deleteTourPackage,
  getTourPackageById,
} = require("../services/tourService");
const addTourPackage = async (req, res) => {
  if (req.user.role !== "Admin") return res.status(403).send("Forbidden");
  const tour = await createTourPackage(req.body);
  await tour.save();
  res.status(201).json(tour);
};

const viewAllTours = async (req, res) => {
  const tours = await getAllTourPackages(req.params.country);
  res.json(tours);
};

const assignAgentsToTour = async (req, res) => {
  try {
    const userid=req.body.data.userid;
    const agentIds=req.body.data.agentIds;
    const updatedTour = await tagTravelAgents(userid, agentIds);
    res.json(updatedTour);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const editTourPackage = async (req, res) => {
  try {
    if (req.user.role !== "Admin") return res.status(403).send("Forbidden");

    const updatedTour = await updateTourPackage(req.params.id, req.body);
    res.json(updatedTour);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteTour = async (req, res) => {
  try {
    if (req.user.role !== "Admin") return res.status(403).send("Forbidden");

    const deleteTour = await deleteTourPackage(req.params.id);
    res.json({message:"Tour deleted"});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const getTour = async (req, res) => {
  try {
    if (req.user.role !== "Admin") return res.status(403).send("Forbidden");

    const Tour = await getTourPackageById(req.params.id);
    res.json(Tour);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  addTourPackage,
  viewAllTours,
  assignAgentsToTour,
  editTourPackage,
  deleteTour,
  getTour
};
