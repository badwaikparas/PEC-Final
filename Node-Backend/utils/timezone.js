const moment = require('moment-timezone');

const IST_ZONE = 'Asia/Kolkata';

const istToUtc = (istDateStr) => {
    return moment.tz(istDateStr, IST_ZONE).utc().toDate();
};

const utcToIst = (utcDate) => {
    return moment.utc(utcDate).tz(IST_ZONE).format();
};

module.exports = {
    istToUtc,
    utcToIst
};
