const { validationResult } = require('express-validator');
const { Mapping, Patient, Doctor } = require('../models');

// Assign doctor to patient
const assignDoctorToPatient = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { patientId, doctorId, notes } = req.body;

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      where: { 
        id: patientId,
        userId: req.user.id 
      }
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or you do not have permission to access this patient'
      });
    }

    // Check if doctor exists
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Check if mapping already exists
    const existingMapping = await Mapping.findOne({
      where: {
        patientId,
        doctorId,
        status: 'Active'
      }
    });

    if (existingMapping) {
      return res.status(400).json({
        success: false,
        message: 'Doctor is already assigned to this patient'
      });
    }

    // Create new mapping
    const mapping = await Mapping.create({
      patientId,
      doctorId,
      notes
    });

    // Fetch the mapping with related data
    const mappingWithDetails = await Mapping.findByPk(mapping.id, {
      include: [
        { model: Patient, as: 'patient' },
        { model: Doctor, as: 'doctor' }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Doctor assigned to patient successfully',
      data: { mapping: mappingWithDetails }
    });
  } catch (error) {
    console.error('Assign doctor to patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get all mappings
const getAllMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({
      include: [
        { model: Patient, as: 'patient' },
        { model: Doctor, as: 'doctor' }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: { mappings }
    });
  } catch (error) {
    console.error('Get all mappings error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get doctors assigned to a specific patient
const getDoctorsForPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      where: { 
        id: patientId,
        userId: req.user.id 
      }
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found or you do not have permission to access this patient'
      });
    }

    const mappings = await Mapping.findAll({
      where: { 
        patientId,
        status: 'Active'
      },
      include: [
        { model: Doctor, as: 'doctor' }
      ],
      order: [['assignedDate', 'DESC']]
    });

    res.json({
      success: true,
      data: { 
        patient: {
          id: patient.id,
          name: patient.name
        },
        mappings 
      }
    });
  } catch (error) {
    console.error('Get doctors for patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Remove doctor from patient
const removeDoctorFromPatient = async (req, res) => {
  try {
    const { id } = req.params;

    const mapping = await Mapping.findByPk(id, {
      include: [
        { model: Patient, as: 'patient' }
      ]
    });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        message: 'Mapping not found'
      });
    }

    // Check if the patient belongs to the user
    if (mapping.patient.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to remove this mapping'
      });
    }

    await mapping.destroy();

    res.json({
      success: true,
      message: 'Doctor removed from patient successfully'
    });
  } catch (error) {
    console.error('Remove doctor from patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  assignDoctorToPatient,
  getAllMappings,
  getDoctorsForPatient,
  removeDoctorFromPatient
};