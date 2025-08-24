const express = require('express');
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const {
  deleteTour,
  addTourPackage,
  assignAgentsToTour,
  editTourPackage,
  viewAllTours,
  getTour
} = require('../controllers/tourController'); 

router.post('/', authenticate, authorizeRoles('Admin'), addTourPackage);
router.put('/:id', authenticate, authorizeRoles('Admin'), editTourPackage);
router.post('/assignToAgent', authenticate, authorizeRoles('Admin'), assignAgentsToTour);
router.get('/:country', authenticate, viewAllTours);
router.get('/:id', authenticate, getTour);
router.delete('/:id', authenticate, authorizeRoles('Admin'), deleteTour);

module.exports = router;
