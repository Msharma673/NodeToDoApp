const express = require('express');
const employeeRoutes = require('./employeeRoutes');
const customerRoutes = require('./customerRoutes');

const router = express.Router();

router.use('/employees', employeeRoutes);
router.use('/customers', customerRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = router;
