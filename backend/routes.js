const express = require('express')
const { startInterview, answerInterview, endInterview, getReportbyid, getReports } = require('./controllers')
const router = express.Router()
console.log("ROUTES.JS LOADED");

router.post('/start', startInterview);
router.post('/answer',answerInterview);
router.post('/end', endInterview);
console.log("REPORT ROUTE REGISTERED");
router.get('/report/:id', getReportbyid);
router.get('/reports', getReports)
module.exports = router;


