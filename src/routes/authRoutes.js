const express = require('express');
const { register, login, logout, getSession } = require('../controllers/authController');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Endpoint: POST /api/v1/auth/register
router.post('/register', register);

// Endpoint: POST /api/v1/auth/login
router.post('/login', login);

// Endpoint: POST /api/v1/auth/logout
router.post('/logout', logout);

// Endpoint: GET /api/v1/auth/session
router.get('/session', getSession);

// --- RUTAS DE GITHUB OAUTH ---
// 1. Endpoint que el usuario visita para iniciar el proceso. 
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

// 2. Endpoint de "Callback". 
router.get('/github/callback',
    // Usamos el middleware de passport para procesar el código de GitHub
    passport.authenticate('github', { failureRedirect: '/login-error' }),
    (req, res) => {
        // Si llegamos a este punto, la estrategia de GitHub funcionó
        // y Passport guardó al usuario (nuevo o existente) en req.user

        // Generamos nuestro JWT local exactamente igual que en tu login estándar
        const token = jwt.sign(
            { userId: req.user._id, role: req.user.role },
            process.env.JWT_SECRET, // Asegurate de usar el mismo secreto de tu .env
            { expiresIn: '1h' }
        );

        // Guardamos el token en la cookie HttpOnly
        res.cookie('authToken', token, {
            httpOnly: true,
            maxAge: 3600000, // 1 hora
            sameSite: 'Lax' // Descomentar si lo venías usando
        });

        // Redirigimos al usuario logueado a su perfil o al frontend
        res.redirect('/api/v1/profile');
    }
);

module.exports = router;