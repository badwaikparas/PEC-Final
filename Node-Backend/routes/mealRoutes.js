const express = require('express');
const router = express.Router();
const mealController = require('../controllers/mealController');

router.post('/', mealController.createMeal); // create meal with userId & mealTime
router.get('/', mealController.getAllMeals);
router.get('/:id', mealController.getMealById);
router.get('/user/:userId', mealController.getMealsByUser); // get meals by user
router.get('/user/:userId/last/:days', mealController.getMealsLastNDays);

module.exports = router;
