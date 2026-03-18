const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  const hdr = req.headers.authorization || '';
  const [type, token] = hdr.split(' ');

  // 1. Verificar formato
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token requerido'
    });
  }

  try {
    // 2. Validar token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Guardar info del usuario
    req.user = payload;

    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token inválido o expirado'
    });
  }
};