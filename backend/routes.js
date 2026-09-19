const express = require('express')
const { startInterview, answerInterview, endInterview, savedReport, getReportbyid, getReports, Registeruser, Loginuser } = require('./controllers')
const router = express.Router()
const authenticateToken = require("./middleware");
console.log("ROUTES.JS LOADED");

router.post('/start', startInterview);
router.post('/answer',answerInterview);
router.post('/end', endInterview);
router.post('/save-report', authenticateToken, savedReport);
console.log("REPORT ROUTE REGISTERED");
router.get('/report/:id', authenticateToken, getReportbyid);
router.get('/reports', authenticateToken, getReports);
router.post('/register', Registeruser);
router.post('/login', Loginuser);
module.exports = router;


