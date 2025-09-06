const express = require('express');
const { body } = require('express-validator');
const { 
  addPatient, 
  getPatients, 
  getPatientById, 
  updatePatient, 
  deletePatient 
} = require('../controllers/patientController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Validation rules
const patientValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('age')
    .isInt({ min: 0, max: 150 })
    .withMessage('Age must be between 0 and 150'),
  body('gender')
    .isIn(['Male', 'Female', 'Other'])
    .withMessage('Gender must be Male, Female, or Other'),
  body('phone')
    .optional()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid phone number'),
  body('emergencyPhone')
    .optional()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid emergency phone number')
];

// All routes are protected
router.use(authMiddleware);

// Routes
router.post('/', patientValidation, addPatient);
router.get('/', getPatients);
router.get('/:id', getPatientById);
router.put('/:id', patientValidation, updatePatient);
router.delete('/:id', deletePatient);

module.exports = router;