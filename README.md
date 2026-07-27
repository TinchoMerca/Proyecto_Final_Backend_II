# 🛡️ Hybrid Auth API - Premium Node.js Backend

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white)

Un sistema de autenticación backend robusto, escalable y seguro, desarrollado con **Node.js**, **Express**, **MongoDB**, **Passport** y **JWT**. Implementa una arquitectura en capas que combina autenticación tradicional mediante email y contraseña con autenticación OAuth2 a través de GitHub, priorizando la seguridad, la escalabilidad y las buenas prácticas de desarrollo.

---

# ✨ Características Principales

- ✅ **Autenticación híbrida**
  - Registro e inicio de sesión con Email/Contraseña.
  - Login mediante GitHub OAuth utilizando Passport.

- 🔐 **Autenticación segura**
  - JSON Web Tokens (JWT).
  - Cookies **HttpOnly**.
  - Protección mediante **SameSite=Lax**.
  - Contraseñas hasheadas con **bcrypt**.

- 🛡️ **Control de acceso (RBAC)**
  - Protección de rutas mediante middlewares.
  - Roles de usuario (`user` y `admin`).

- 📦 **Persistencia de sesiones**
  - `express-session`
  - `connect-mongo`

- 🧩 **Arquitectura limpia**
  - Separación de responsabilidades.
  - Código modular y escalable.
  - Fácil mantenimiento.

---

# 📂 Estructura del Proyecto

```text
src
│
├── config/
│   ├── db.js
│   └── passport.js
│
├── controllers/
│   └── auth.controller.js
│
├── middlewares/
│   ├── verifyToken.js
│   └── verifyRole.js
│
├── models/
│   └── User.js
│
├── routes/
│   ├── auth.routes.js
│   └── user.routes.js
│
├── strategies/
│   └── github.strategy.js
│
├── app.js
└── server.js
```

---

# 📍 Endpoints Principales

## 🔐 Autenticación

| Método | Endpoint | Descripción | Acceso |
|---------|----------|-------------|---------|
| POST | `/api/v1/auth/register` | Registrar un usuario | Público |
| POST | `/api/v1/auth/login` | Iniciar sesión | Público |
| GET | `/api/v1/auth/github` | Login con GitHub | Público |
| GET | `/api/v1/auth/github/callback` | Callback OAuth de GitHub | Público |
| POST | `/api/v1/auth/logout` | Cerrar sesión | Público |
| GET | `/api/v1/auth/session` | Obtener sesión actual | Público |

---

## 🛡️ Rutas Protegidas

| Método | Endpoint | Descripción | Acceso |
|---------|----------|-------------|---------|
| GET | `/api/v1/profile` | Información del usuario autenticado | User / Admin |
| GET | `/api/v1/admin` | Panel de administración | Solo Admin |

---

# 🔒 Seguridad Implementada

### ✔ JWT (JSON Web Token)

Los usuarios autenticados reciben un JWT firmado que se almacena en una cookie HttpOnly.

### ✔ Cookies HttpOnly

El token nunca es accesible desde JavaScript, reduciendo el riesgo de ataques XSS.

### ✔ Protección CSRF

Las cookies utilizan la política:

```javascript
sameSite: "lax"
```

lo que ayuda a prevenir ataques Cross Site Request Forgery.

### ✔ Hash de contraseñas

Las contraseñas nunca se almacenan en texto plano.

Se utiliza:

```javascript
bcrypt
```

para generar hashes seguros antes de guardar el usuario.

### ✔ Middleware de autenticación

Todas las rutas protegidas verifican:

- existencia del token
- firma válida
- expiración
- rol del usuario

antes de permitir el acceso.

---

# 🛠️ Tecnologías Utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Passport GitHub2
- JSON Web Token (JWT)
- bcrypt
- express-session
- connect-mongo
- cookie-parser
- dotenv

---

# 🚀 Instalación

## 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/tu-repositorio.git

cd tu-repositorio
```

---

## 2. Instalar dependencias

```bash
npm install
```

---

## 3. Configurar variables de entorno

Crear un archivo:

```text
.env
```

Tomando como referencia:

```text
.env.example
```

Variables necesarias:

```env
MONGODB_URI=

JWT_SECRET=

SESSION_SECRET=

GITHUB_CLIENT_ID=

GITHUB_CLIENT_SECRET=

NODE_ENV=development

PORT=8080
```

---

## 4. Ejecutar el proyecto

Modo desarrollo

```bash
npm run dev
```

Modo producción

```bash
npm start
```

---

# 📌 Flujo de Autenticación

```text
Usuario
   │
   ▼
Login / Registro
   │
   ▼
Validación
   │
   ▼
bcrypt
   │
   ▼
JWT
   │
   ▼
Cookie HttpOnly
   │
   ▼
Middleware verifyToken
   │
   ▼
Ruta Protegida
```

---

# 🎯 Objetivos del Proyecto

Este proyecto fue desarrollado con el objetivo de practicar e implementar conceptos avanzados de desarrollo Backend, tales como:

- Arquitectura MVC
- Autenticación con JWT
- OAuth2 con GitHub
- Passport.js
- Middlewares personalizados
- Cookies seguras
- Gestión de sesiones
- MongoDB + Mongoose
- Seguridad en aplicaciones Node.js
- Control de acceso basado en roles (RBAC)

---

# 👨‍💻 Autor

**Martín Mercado**

Backend Developer | Node.js | Express | MongoDB

---