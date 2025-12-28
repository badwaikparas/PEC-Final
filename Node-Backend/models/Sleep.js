const mongoose = require('mongoose');

const sleepStageSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ['light', 'deep', 'rem', 'awake'],
            required: true
        },
        start: { type: Date, required: true },
        end: { type: Date, required: true }
    },
    { _id: false } // prevent extra _id for stages
);

const sleepSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            unique: true // sleep_c43d7fe2...
        },
        userId: {
            type: String,
            required: true // user email or user id
        },
        type: {
            type: String,
            enum: ['night', 'nap'],
            required: true
        },
        startTime: { type: Date, required: true },
        endTime: { type: Date, required: true },
        totalSleepMinutes: { type: Number, required: true },
        stages: {
            type: [sleepStageSchema],
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Sleep', sleepSchema);
