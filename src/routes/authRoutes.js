const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const passport = require('passport');
const router = express.Router();

// Endpoint: POST /api/v1/auth/register
router.post('/register', register);

// Endpoint: POST /api/v1/auth/login
router.post('/login', login);

// Endpoint: POST /api/v1/auth/logout
router.post('/logout', logout);

// --- RUTAS DE GITHUB OAUTH ---
// 1. Endpoint que el usuario visita para iniciar el proceso. 
router.get('/github', passport.authenticate('github', { scope: [ 'user:email' ] }));

// 2. Endpoint de "Callback". 
router.get('/github/callback', 
    passport.authenticate('github', { failureRedirect: '/login-fallido' }),
    (req, res) => {
        res.status(200).json({ 
            message: 'Autenticación con GitHub exitosa', 
            user: req.user 
        });
    }
);

module.exports = router;