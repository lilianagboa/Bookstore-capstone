require ('dotenv').config();

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const requireAuth = (req, res, next) => { 

    const token = req.cookies.jwt; 

    console.log("TOKEN:", token);

    // check json web token exists & is verified
    if (token) { 
        jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
            if (err) { 
                console.log(err.message);
                return res.redirect('/login');
            } else { 
                console.log(decodedToken);
                next();
            }
        });

    } else { 
        return res.redirect('/login');
    }
}


// check current user 
const checkUser = (req, res, next) => { 

    const token = req.cookies.jwt; 

    if (token) { 
        jwt.verify(token, 'super secret key for jwt', async (err, decodedToken) => {
            if (err) { 
                console.log(err.message);
                res.locals.user = null;
                next();
            } else { 
                console.log(decodedToken);
                let user = await User.findById(decodedToken.id);
                res.locals.user = user; 
                next();
            }
        });
    } else { 
        res.locals.user = null;
        next();
    }
}

module.exports = { requireAuth, checkUser };