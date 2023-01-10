const jwt = require('jsonwebtoken')
const createError = require('http-errors')

const tokenKey = process.env.APP_KEY || '#DemoSecretTokenKey321';

const verifyToken = (req, res, next) => {

  const bearerHeader = req.headers.authorization;

  if (bearerHeader) {
    const type = bearerHeader.split(' ')[0];
    const token = bearerHeader.split(' ')[1];

    if (!token || type !== 'Bearer') {
      return res.status(401).json({
        statusCode: res.statusCode,
        status: 'error',
        message: 'A token is required for authentication'
      })
      // next(createError(403));
    }
    
    try {
      const decoded = jwt.verify(token, tokenKey);
      req.user = decoded;
    } catch (err) {
      next(createError(401));
    }

  } else {
    next(createError(401));
  }

  return next();
}

module.exports = verifyToken