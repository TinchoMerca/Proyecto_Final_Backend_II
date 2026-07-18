const express = require('express');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json({ 
        message: 'Bienvenido a tu perfil protegido', 
        user: req.user 
    });
});

router.get('/admin', verifyToken, authorizeRoles('admin'), (req, res) => {
    res.status(200).json({ 
        message: 'Bienvenido al panel de administración', 
        user: req.user 
    });
});

module.exports = router;