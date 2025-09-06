const sequelize = require('../config/db');
const User = require('./user');
const Patient = require('./patient');
const Doctor = require('./doctor');
const Mapping = require('./mapping');

// Define associations
User.hasMany(Patient, { foreignKey: 'userId', as: 'patients' });
Patient.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Many-to-many relationship between Patient and Doctor through Mapping
Patient.belongsToMany(Doctor, { 
  through: Mapping, 
  foreignKey: 'patientId', 
  otherKey: 'doctorId',
  as: 'doctors'
});

Doctor.belongsToMany(Patient, { 
  through: Mapping, 
  foreignKey: 'doctorId', 
  otherKey: 'patientId',
  as: 'patients'
});

// Direct associations with Mapping
Mapping.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient' });
Mapping.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'doctor' });

module.exports = {
  sequelize,
  User,
  Patient,
  Doctor,
  Mapping
};