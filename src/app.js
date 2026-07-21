const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');

// Importamos las rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

// Traemos la estrategia de GitHub para que Passport la conozca
require('./strategies/githubStrategy');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// Configuración de Sesiones usando MongoStore.create
app.use(session({
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        ttl: 14 * 24 * 60 * 60 // 14 días
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// Inicializamos Passport y sus sesiones
app.use(passport.initialize());
app.use(passport.session());

// Conectamos las rutas
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', userRoutes);

module.exports = app;