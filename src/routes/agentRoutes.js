const express = require('express');
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const {
 registerAgent,
 getAgents,getAgentstaggedTours,getAgentBookigsTours
} = require('../controllers/agentController');

router.post('/', authenticate, authorizeRoles('Admin'), registerAgent);
router.get('/', authenticate, authorizeRoles('Admin'), getAgents);
router.get('/tour', authenticate, authorizeRoles('Agent'), getAgentstaggedTours);
router.get('/bookingsbyagent', authenticate, authorizeRoles('Agent'), getAgentBookigsTours);

module.exports = router;
