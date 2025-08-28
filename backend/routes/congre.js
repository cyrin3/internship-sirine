const express = require('express');
const router = express.Router();
const demandCongreController = require('../controllers/demandCongreController');

router.post('/', demandCongreController.createDemandCongre);
router.patch('/:id/accepter', demandCongreController.accepterDemandCongre);
router.patch('/:id/refuser', demandCongreController.refuserDemandCOngre);
router.get('/:id', demandCongreController.getDemandCongreById);
router.get('/user/:userId', demandCongreController.getDemandCongreByUserId);
router.get('/', demandCongreController.getAllDemandCongres);

module.exports = router;
    