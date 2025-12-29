const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    tag: { type: String, required: true },
    description: { type: String, required: true },
    fullDescription: { type: String, required: false }, // optional rakhein kyunki data mein nahi hai
    location: { type: String, required: true },
    link: { type: String, default: '#apply' },
    category: { type: String, required: true }
}, { timestamps: true });

// SABSE ZAROORI LINE:
module.exports = mongoose.model('Job', JobSchema);