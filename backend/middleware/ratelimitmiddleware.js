const ratelimit = require("express-rate-limit");
const limiter = ratelimit({
    windowMs: 1*60*1000,
    limit : 50,
    message : {
        success : false,
        message : "too many request try after sometimes"
    },
    standardHeaders : "draft-8",
    legacyHeaders : false
})
module.exports = limiter;