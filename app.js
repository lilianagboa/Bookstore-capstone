require ('dotenv').config();

//express app 
const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const axios = require('axios');

const { requireAuth, checkUser } = require('./middlewares/authMiddleware');
const ShelfBook = require('./models/ShelfBook');

const apiKey = process.env.BIG_BOOK_API_KEY;


//middleware 
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkUser);
app.use(morgan('dev'));


//register view engine 
app.set('view engine', 'ejs');




//database connection
const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI)
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });
    })
    .catch((err) => console.log(err));



//routes  
app.get('/', (req, res) => {
    res.render('index' , {title: 'Home'});    
}); 
app.use('/auth', authRoutes);
app.get('/login', (req, res) => {
    res.render('login' , {title: 'Login'});    
}); 
app.get('/signup', (req, res) => {
    res.render('signup' , {title: 'Signup'});    
}); 


app.get('/browse', async (req, res) => { 
   try { 
    const query = req.query.search || 'best sellers'; 
    let books = []; 
    if (query) { 
        const response = await fetch (`https://api.bigbookapi.com/search-books?api-key=${apiKey}&query=${encodeURIComponent(query)}`);
        const data = await response.json();
        books = data.books.map(book => book[0]); 
    }
    res.render('browse', { title: 'Browse Books', books });
   } catch (err) {
    console.log(err);
    res.status(500).render('404', { title: 'Error' });
   }
}); 
   
    async function searchBooks(query) {
        const response = await fetch(`https://api.bigbookapi.com/search-books?api-key=${apiKey}&query=${encodeURIComponent(query)}` );
        const data = await response.json();
        return data.books;
    }
    
    async function getSimilarBooks(bookId) {
        const response = await fetch( `https://api.bigbookapi.com/similar-books?api-key=${apiKey}&id=${bookId}` );
        const data = await response.json();
        return data.similar_books;
    }


const shelfRoutes = require('./routes/shelfRoutes');
app.use('/', shelfRoutes);




//404 page
app.use((req, res) => {
    res.status(404).render('404', {title: 'Error' });
});     

