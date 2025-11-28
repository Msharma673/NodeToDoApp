const Joi = require('joi');

const employeeSchema = Joi.object({
  firstName: Joi.string().trim().min(2).max(80).required(),
  lastName: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().email().required(),
  salary: Joi.number().precision(2).min(0).required(),
  status: Joi.string().valid('active', 'inactive').default('active')
});

const customerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().trim().max(20).allow(null, ''),
  city: Joi.string().trim().max(80).allow(null, ''),
  age: Joi.number().integer().min(0).max(150).allow(null)
});

const validate = (schema) => (req, res, next) => {
  const { value, error } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });

  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      details: error.details.map((detail) => detail.message)
    });
  }

  req.validatedBody = value;
  return next();
};

module.exports = {
  validateEmployee: validate(employeeSchema),
  validateCustomer: validate(customerSchema)
};
