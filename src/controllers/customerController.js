const customerService = require('../services/customerService');

const parseMode = (req) => (req.query.mode === 'sql' ? 'sql' : 'orm');

exports.list = async (req, res, next) => {
  try {
    const data = await customerService.listCustomers(parseMode(req));
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const customer = await customerService.getCustomerById(req.params.id, parseMode(req));
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const customer = await customerService.createCustomer(req.validatedBody, parseMode(req));
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const customer = await customerService.updateCustomer(req.params.id, req.validatedBody, parseMode(req));
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const removed = await customerService.deleteCustomer(req.params.id, parseMode(req));
    if (!removed) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
