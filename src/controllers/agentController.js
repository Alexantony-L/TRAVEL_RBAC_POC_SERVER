const {
  createAgent,
  fetchAgents,
  assignTourToAgent,
  fetchAssignedList,
  fetchbookingList
} = require('../services/agentService');

const registerAgent = async (req, res) => {
  try {
    const agent = await createAgent(req.body);
    res.status(201).json(agent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const getAgents = async (req, res) => {
  try {
    const agents = await fetchAgents(req.user);
    res.json(agents);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
};
const getAgentstaggedTours = async (req, res) => {
  try {
  
    const tourlist = await fetchAssignedList(req.user.id);
    res.json(tourlist);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetchAssignedLis' });
  }
};
const getAgentBookigsTours = async (req, res) => {
  try {
  
    const bookinglist = await fetchbookingList(req.user.id);
    res.json(bookinglist);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetchbooking list' });
  }
};

const assignTour = async (req, res) => {
  try {
    const { agentId } = req.body;
    const tourId = req.params.tourId;

    const updatedAgent = await assignTourToAgent(tourId, agentId);
    res.json({ message: 'Tour assigned successfully', agent: updatedAgent });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  registerAgent,
  getAgents,
  assignTour,
  getAgentstaggedTours,
  getAgentBookigsTours
};
