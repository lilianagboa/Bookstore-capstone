const express = require('express');
const router = express.Router();
const ShelfBook = require('../models/ShelfBook');
const { requireAuth } = require('../middlewares/authMiddleware');


// Adding book to shelf 
router.post('/addToShelf', requireAuth, async (req, res) => {

    try {
        console.log('res.locals.user:', res.locals.user); // ← add this
        console.log('req.body:', req.body);    
        const userId = res.locals.user._id;

        // checks if the book is already on shelf 
        const existingBook = await ShelfBook.findOne({ user: userId, title: req.body.title });
        if (existingBook) {
            return res.send('This book is already on your shelf.');
        } 

        await ShelfBook.create({
            user: userId,
            title: req.body.title,
            author: req.body.author,
            description: req.body.description, 
            image: req.body.image,
            book_id: req.body.book_id,
        });

        res.redirect('/myShelf');

    } catch(err) {

        console.log(err);
        res.send('Error adding book');

    }
});


// Displaying books in shelf
router.get('/myShelf', requireAuth, async (req, res) => {

    try {
        const userId = res.locals.user._id;
        
        const books = await ShelfBook.find({ user: userId });

        res.render('myShelf', { title: "My Shelf", books });

    } catch(err) {

        console.log(err);
        res.send('Error loading shelf');

    }
});

module.exports = router;