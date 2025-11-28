const express = require('express');
const controller = require('../controllers/employeeController');
const { validateEmployee } = require('../middleware/validation');

const router = express.Router();

router.get('/', controller.list);
router.get('/contacts', controller.listContacts);
router.get('/:id', controller.getById);
router.post('/', validateEmployee, controller.create);
router.put('/:id', validateEmployee, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
