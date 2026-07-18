const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session'); // <-- 1. Importamos el gestor de sesiones
const MongoStore = require('connect-mongo'); // <-- 2. Importamos el conector para MongoDB
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// --- CONFIGURACIÓN DE SESIONES ---
app.use(session({
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI, 
        ttl: 14 * 24 * 60 * 60 
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, 
}));

const passport = require('passport');
require('./strategies/githubStrategy'); 
app.use(passport.initialize());
app.use(passport.session());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', userRoutes);

module.exports = app;