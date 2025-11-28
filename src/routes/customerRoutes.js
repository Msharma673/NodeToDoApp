const express = require('express');
const controller = require('../controllers/customerController');
const { validateCustomer } = require('../middleware/validation');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', validateCustomer, controller.create);
router.put('/:id', validateCustomer, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
