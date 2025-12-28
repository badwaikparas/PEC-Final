const Sleep = require('../models/Sleep');
const moment = require('moment-timezone');

const createSleep = async (sleepData) => {
    return await Sleep.create(sleepData);
};

const getSleepByUser = async (userId) => {
    return await Sleep.find({ userId }).sort({ startTime: -1 });
};

const getSleepById = async (sleepId) => {
    return await Sleep.findOne({ id: sleepId });
};

const deleteSleep = async (sleepId) => {
    return await Sleep.findOneAndDelete({ id: sleepId });
};

const getSleepBetweenDates = async ({ userId, startDate, endDate }) => {
    const startUTC = istToUtc(startDate);
    const endUTC = istToUtc(endDate);

    const query = {
        startTime: { $gte: startUTC },
        endTime: { $lte: endUTC }
    };

    if (userId) {
        query.userId = userId;
    }

    return await Sleep.find(query).sort({ startTime: 1 });
};

const getSleepSummariesBetweenDates = async ({ userId, startDate, endDate }) => {
    // Convert IST start/end to UTC
    const startUTC = moment.tz(`${startDate} 00:00:00`, 'Asia/Kolkata').utc().toDate();
    const endUTC = moment.tz(`${endDate} 23:59:59`, 'Asia/Kolkata').utc().toDate();

    // Fetch all sleep sessions that overlap the range
    return await Sleep.find({
        userId,
        $or: [
            { startTime: { $gte: startUTC, $lte: endUTC } },    // starts within range
            { endTime: { $gte: startUTC, $lte: endUTC } },      // ends within range
            { startTime: { $lte: startUTC }, endTime: { $gte: endUTC } } // fully covers range
        ]
    })
        .select('id userId type startTime endTime totalSleepMinutes')
        .sort({ startTime: 1 })
        .lean();
};

const getSleepSummariesLastNDays = async ({ userId, n = 7 }) => {
    n = parseInt(n);

    // End date = now in IST
    const endDateIST = moment.tz('Asia/Kolkata');

    // Start date = n days ago in IST
    const startDateIST = endDateIST.clone().subtract(n - 1, 'days'); // include today

    return getSleepSummariesBetweenDates({
        userId,
        startDate: startDateIST.format('YYYY-MM-DD'),
        endDate: endDateIST.format('YYYY-MM-DD')
    });
};


module.exports = {
    createSleep,
    getSleepByUser,
    getSleepById,
    deleteSleep,
    getSleepBetweenDates,
    getSleepSummariesBetweenDates,
    getSleepSummariesLastNDays
};
