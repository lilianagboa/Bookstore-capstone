const mongoose = require('mongoose');

const shelfSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    title: String,
    author: String,
    description: String,
    image: String, 
    book_id: String

});

module.exports = mongoose.model('ShelfBook', shelfSchema);