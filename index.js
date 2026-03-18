require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const auth = require('./middlewares/auth');

const app = express();
app.use(express.json());

// Base de datos en memoria
const users = [];

// Registro de usuario
app.post('/auth/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Email y password son requeridos'
    });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(409).json({
      ok: false,
      mensaje: 'Email ya registrado'
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    users.push({
      email,
      passwordHash,
      role: 'user'
    });

    return res.status(201).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al registrar usuario'
    });
  }
});

// Login (genera JWT)
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Email y password son requeridos'
    });
  }

  const user = users.find(u => u.email === email);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Credenciales inválidas'
    });
  }

  try {
    const token = jwt.sign(
      {
        sub: email,
        email,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || '15m'
      }
    );

    return res.json({
      ok: true,
      token
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al generar token'
    });
  }
});

// Ruta protegida
app.get('/api/perfil', auth, (req, res) => {
  res.json({
    ok: true,
    data: {
      email: req.user.email,
      role: req.user.role
    }
  });
});

// Ruta para probar error 500 (opcional)
app.get('/error', (req, res) => {
  throw new Error('Error de prueba');
});

// Middleware 404
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: 'Ruta no encontrada'
  });
});

// Middleware de errores
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    ok: false,
    mensaje: 'Error interno del servidor'
  });
});

// Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});