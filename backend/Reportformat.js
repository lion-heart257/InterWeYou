const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
    jobTitle: String,

    score: Number,

    summary: String,

    strengths: [String],

    improvements: [String],

    technicalPerformance: String,

    communication: String,

    projectDiscussion: String,

    verdict: String,

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Report", reportSchema);