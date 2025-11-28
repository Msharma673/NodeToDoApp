const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Employee = require('./employee.model')(sequelize, Sequelize.DataTypes);
db.Customer = require('./customer.model')(sequelize, Sequelize.DataTypes);

module.exports = db;
