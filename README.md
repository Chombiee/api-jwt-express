# 🔐 API JWT con Express

API REST desarrollada con Node.js y Express que implementa autenticación y autorización usando JWT.

---

## 🚀 Instalación

npm install

---

## ⚙️ Configuración

Crear archivo `.env` en la raíz:

PORT=3000
JWT_SECRET=super_clave_ultra_secreta
JWT_EXPIRES=15m

---

## ▶️ Ejecución

npm run dev

Servidor:
http://localhost:3000

---

## 🔑 Endpoints

### Registro
POST /auth/register

{
  "email": "demo@mail.com",
  "password": "123456"
}

---

### Login
POST /auth/login

{
  "email": "demo@mail.com",
  "password": "123456"
}

Respuesta:

{
  "ok": true,
  "token": "JWT_TOKEN"
}

---

### Ruta protegida
GET /api/perfil

Header requerido:

Authorization: Bearer JWT_TOKEN

Respuesta:

{
  "ok": true,
  "data": {
    "email": "demo@mail.com",
    "role": "user"
  }
}

---

## ❌ Errores

400 → datos faltantes  
401 → no autorizado / token inválido  
404 → ruta no encontrada  
500 → error interno  

---

## 📁 Estructura

middlewares/
  └── auth.js
index.js
.env
package.json

---
