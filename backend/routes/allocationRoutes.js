const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/allocationController');

router.get('/',                          ctrl.getAllocations);
router.get('/employee/:employeeId',      ctrl.getAllocationsByEmployee);
router.post('/',                         ctrl.createAllocation);
router.put('/:id',                       ctrl.updateAllocation);
router.delete('/:id',                    ctrl.deleteAllocation);

module.exports = router;