const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// --- REGISTRO DE USUARIO ---
const register = async (req, res) => {
    try {
        const { first_name, last_name, email, password } = req.body;

        // 1. Verificar si el usuario ya existe (Validación de duplicados)
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: 'El correo ya está registrado' });
        }

        // 2. Hashear la contraseña con bcrypt
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 3. Crear y guardar el nuevo usuario
        const newUser = new User({
            first_name,
            last_name,
            email,
            password: hashedPassword // Guardamos el hash, NUNCA la clave real
        });

        await newUser.save();

        res.status(201).json({ message: 'Usuario registrado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al registrar' });
    }
};

// --- LOGIN DE USUARIO ---
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Buscar al usuario por email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 2. Comparar la contraseña ingresada con el hash de la base de datos
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 3. Generar el JWT (JSON Web Token)
        // El payload es la información que viaja dentro del token
        const payload = { 
            userId: user._id, 
            role: user.role 
        };
        
        // Firmamos el token con nuestra clave secreta y le damos 1 hora de vida
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        // 4. Enviar el token en una Cookie segura
        res.cookie('authToken', token, {
            httpOnly: true, // Evita que el token sea leído por JavaScript en el frontend (mitiga ataques XSS)
            sameSite: 'Lax', // Protege contra ataques CSRF al limitar cuándo se envía la cookie
            secure: process.env.NODE_ENV === 'production', // Solo viaja por HTTPS en producción
            maxAge: 3600000 // 1 hora en milisegundos (coincide con el JWT)
        });

        res.status(200).json({ message: 'Login exitoso', role: user.role });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al loguear' });
    }
};

// --- LOGOUT DE USUARIO ---
const logout = (req, res) => {
    // 1. Destruimos la sesión en la base de datos (connect-mongo)
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Error interno al cerrar sesión' });
        }
        
        // 2. Limpiamos la cookie del JWT en el navegador del usuario
        res.clearCookie('authToken');
        
        // 3. Limpiamos la cookie de la sesión de express-session (por defecto se llama connect.sid)
        res.clearCookie('connect.sid');
        
        res.status(200).json({ message: 'Sesión cerrada exitosamente' });
    });
};

module.exports = { register, login, logout };