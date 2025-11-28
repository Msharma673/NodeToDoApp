const employeeService = require('../services/employeeService');

const parseMode = (req) => req.query.mode === 'sql' ? 'sql' : 'orm';

exports.list = async (req, res, next) => {
  try {
    const data = await employeeService.listEmployees(parseMode(req));
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.listContacts = async (req, res, next) => {
  try {
    const data = await employeeService.listEmployeeContacts(parseMode(req));
    res.json(
      data.map((employee) => ({
        id: employee.id,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email
      }))
    );
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const employee = await employeeService.getEmployeeById(req.params.id, parseMode(req));
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const employee = await employeeService.createEmployee(req.validatedBody, parseMode(req));
    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const employee = await employeeService.updateEmployee(req.params.id, req.validatedBody, parseMode(req));
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const removed = await employeeService.deleteEmployee(req.params.id, parseMode(req));
    if (!removed) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
