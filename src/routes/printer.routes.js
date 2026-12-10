const express = require('express');
const router = express.Router();
const printerController = require('../controllers/printer.controller');

router.post('/print/comanda/cancelacion/:dataPrint', printerController.printCancelacion);
router.post('/print/comanda/:dataPrint', printerController.printComanda);
router.post('/print/:dataPrint',  printerController.print);
router.get('/status', printerController.status);

module.exports = router;
