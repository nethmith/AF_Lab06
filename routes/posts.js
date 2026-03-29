const express = require('express');
const multer = require('multer');
const path = require('path');
const { posts } = require('../data');
const { authenticateJWT } = require('../middleware/authMiddleware');

const router = express.Router();

// Setup Multer for image upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Create a new post (protected route)
router.post('/', authenticateJWT, upload.single('image'), (req, res) => {
    const { title, content } = req.body;
    const author = req.user.username;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newPost = {
        id: posts.length + 1,
        title,
        content,
        author,
        image: imagePath,
        createdAt: new Date().toISOString()
    };

    posts.push(newPost);
    res.status(201).json({ message: 'Post created successfully', post: newPost });
});

// Read all posts (also with pagination)
router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const results = {};

    if (endIndex < posts.length) {
        results.next = {
            page: page + 1,
            limit: limit
        };
    }

    if (startIndex > 0) {
        results.previous = {
            page: page - 1,
            limit: limit
        };
    }

    results.posts = posts.slice(startIndex, endIndex);

    res.json(results);
});

// Read a single post
router.get('/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (post) {
        res.json(post);
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
});

// Update a post
router.put('/:id', authenticateJWT, upload.single('image'), (req, res) => {
    const postId = parseInt(req.params.id);
    const { title, content } = req.body;
    const post = posts.find(p => p.id === postId);

    if (post) {
        // Only author can edit 
        if(post.author !== req.user.username) {
            return res.status(403).json({ message: 'Forbidden: You can only edit your own posts' });
        }

        post.title = title || post.title;
        post.content = content || post.content;
        
        if (req.file) {
            post.image = `/uploads/${req.file.filename}`;
        }

        res.json({ message: 'Post updated successfully', post });
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
});

// Delete a post
router.delete('/:id', authenticateJWT, (req, res) => {
    const postId = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === postId);

    if (postIndex !== -1) {
        // Only author can delete
        if(posts[postIndex].author !== req.user.username) {
            return res.status(403).json({ message: 'Forbidden: You can only delete your own posts' });
        }

        posts.splice(postIndex, 1);
        res.json({ message: 'Post deleted successfully' });
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
});

module.exports = router;
