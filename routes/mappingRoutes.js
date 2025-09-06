const express = require('express');
const { body } = require('express-validator');
const { 
  assignDoctorToPatient, 
  getAllMappings, 
  getDoctorsForPatient, 
  removeDoctorFromPatient 
} = require('../controllers/mappingController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Validation rules
const mappingValidation = [
  body('patientId')
    .isInt({ min: 1 })
    .withMessage('Patient ID must be a positive integer'),
  body('doctorId')
    .isInt({ min: 1 })
    .withMessage('Doctor ID must be a positive integer'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes must not exceed 1000 characters')
];

// All routes are protected
router.use(authMiddleware);

// Routes
router.post('/', mappingValidation, assignDoctorToPatient);
router.get('/', getAllMappings);
router.get('/:patientId', getDoctorsForPatient);
router.delete('/:id', removeDoctorFromPatient);

module.exports = router;