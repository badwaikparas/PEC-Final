const Meal = require('../models/Meal');

const createMeal = async (mealData) => {
    const meal = new Meal(mealData);
    return await meal.save();
};

const getAllMeals = async () => {
    return await Meal.find();
};

const getMealById = async (id) => {
    return await Meal.findById(id);
};

const getMealsByUser = async (userId) => {
    return await Meal.find({ userId });
};

const getMealsLastNDays = async (userId, days) => {
    const now = new Date();
    const pastDate = new Date();
    pastDate.setDate(now.getDate() - days);

    return await Meal.find({
        userId,
        mealTime: { $gte: pastDate, $lte: now }
    }).sort({ mealTime: -1 }); // newest first
};

module.exports = {
    createMeal,
    getAllMeals,
    getMealById,
    getMealsByUser,
    getMealsLastNDays
};
