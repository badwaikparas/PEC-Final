const mongoose = require('mongoose');

const NutrientsSchema = new mongoose.Schema({
    carbs_g: Number,
    fat_g: Number,
    protein_g: Number,
}, { _id: false });

const ItemSchema = new mongoose.Schema({
    calories: Number,
    name: String,
    nutrients: NutrientsSchema,
    quantity_estimate: String
}, { _id: false });

const MealSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // new
    mealTime: { type: Date, default: Date.now }, // new
    is_this_really_the_right_meal: { type: String, required: true },
    brief_summary: { type: String },
    food_name: { type: String, required: true },
    health_rating_1_to_10: { type: Number, min: 1, max: 10 },
    items: [ItemSchema],
    total_calories: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Meal', MealSchema);
