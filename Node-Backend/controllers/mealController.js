const mealService = require('../services/mealService');

const createMeal = async (req, res) => {
    try {
        // Ensure userId and mealTime are included in request body
        const { userId, mealTime } = req.body;
        if (!userId) return res.status(400).json({ error: "userId is required" });

        const meal = await mealService.createMeal(req.body);
        res.status(201).json(meal);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getAllMeals = async (req, res) => {
    try {
        const meals = await mealService.getAllMeals();
        res.status(200).json(meals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getMealById = async (req, res) => {
    try {
        const meal = await mealService.getMealById(req.params.id);
        if (!meal) return res.status(404).json({ error: 'Meal not found' });
        res.status(200).json(meal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getMealsByUser = async (req, res) => {
    try {
        const meals = await mealService.getMealsByUser(req.params.userId);
        res.status(200).json(meals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const getMealsLastNDays = async (req, res) => {
    try {
        const { userId, days } = req.params;
        if (!userId || !days) {
            return res.status(400).json({ error: "userId and days are required" });
        }
        const meals = await mealService.getMealsLastNDays(userId, parseInt(days));
        res.status(200).json(meals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createMeal,
    getAllMeals,
    getMealById,
    getMealsByUser,
    getMealsLastNDays
};

