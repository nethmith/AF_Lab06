const express = require('express');
const { posts } = require('../data');
const router = express.Router();

router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const results = {};

    results.hasNext = endIndex < posts.length;
    results.hasPrev = startIndex > 0;
    results.nextPage = page + 1;
    results.prevPage = page - 1;
    results.posts = posts.slice(startIndex, endIndex);
    
    // Reverse for UI to show latest first? Let's keep it simple.

    res.render('home', {
        title: 'Social Media App',
        posts: results.posts,
        hasNext: results.hasNext,
        hasPrev: results.hasPrev,
        nextPage: results.nextPage,
        prevPage: results.prevPage,
        page: page
    });
});

module.exports = router;
