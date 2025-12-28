const sleepService = require('../services/sleepService');
const { utcToIst } = require('../utils/timezone');

const createSleep = async (req, res) => {
    try {
        const sleep = await sleepService.createSleep(req.body);
        res.status(201).json(sleep);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const getSleepByUser = async (req, res) => {
    try {
        const sleeps = await sleepService.getSleepByUser(req.params.userId);
        res.json(sleeps);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getSleepById = async (req, res) => {
    try {
        const sleep = await sleepService.getSleepById(req.params.sleepId);
        if (!sleep) {
            return res.status(404).json({ error: 'Sleep record not found 0' });
        }
        res.json(sleep);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteSleep = async (req, res) => {
    try {
        const deleted = await sleepService.deleteSleep(req.params.sleepId);
        if (!deleted) {
            return res.status(404).json({ error: 'Sleep record not found 1' });
        }
        res.json({ message: 'Sleep record deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Fetch sleep between arbitrary dates
const getSleepBetweenDates = async (req, res) => {
    try {
        const { userId, startDate, endDate } = req.query; // <-- use query

        if (!startDate || !endDate) {
            return res.status(400).json({
                error: 'startDate and endDate (IST) are required'
            });
        }

        const sleeps = await sleepService.getSleepSummariesBetweenDates({
            userId,
            startDate,
            endDate
        });

        if (!sleeps || sleeps.length === 0) {
            return res.status(404).json({ error: 'Sleep record not found 2' });
        }

        const formatted = sleeps.map(sleep => ({
            ...sleep,
            startTime: utcToIst(sleep.startTime),
            endTime: utcToIst(sleep.endTime)
        }));

        res.json({
            timezone: 'Asia/Kolkata',
            count: formatted.length,
            data: formatted
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Fetch last N days of sleep
const getSleepLastNDays = async (req, res) => {
    console.log("hi")
    try {
        const { userId, days } = req.query;
        console.log(userId)
        console.log(days)
        if (!userId) {
            return res.status(400).json({ error: 'userId is required' });
        }

        const n = parseInt(days) || 7;

        const sleeps = await sleepService.getSleepSummariesLastNDays({ userId, n });

        const formatted = sleeps.map(sleep => ({
            ...sleep,
            startTime: utcToIst(sleep.startTime),
            endTime: utcToIst(sleep.endTime)
        }));

        res.json({
            timezone: 'Asia/Kolkata',
            userId,
            days: n,
            count: formatted.length,
            data: formatted
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    createSleep,
    getSleepByUser,
    getSleepById,
    deleteSleep,
    getSleepBetweenDates,
    getSleepLastNDays
};
