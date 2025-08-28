const express = require('express');
const router = express.Router();
const departementController = require('../controllers/departementController');

router.post('/', departementController.createDepartement);
router.get('/', departementController.getDepartements);
router.get('/:id', departementController.getDepartementById);
router.put('/:id', departementController.updateDepartement);
router.delete('/:id', departementController.deleteDepartement);

module.exports = router;
