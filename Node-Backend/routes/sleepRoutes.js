const express = require('express');
const router = express.Router();
const sleepController = require('../controllers/sleepController');

router.post('/', sleepController.createSleep);
router.get('/user/:userId', sleepController.getSleepByUser);
router.get('/betweenDates', sleepController.getSleepBetweenDates);
router.get('/lastNDays', sleepController.getSleepLastNDays);
router.get('/:sleepId', sleepController.getSleepById);
router.delete('/:sleepId', sleepController.deleteSleep);


module.exports = router;
