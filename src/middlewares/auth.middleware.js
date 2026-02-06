import jwt from 'jsonwebtoken';
import { CustomError } from './error-handler.middleware.js';

const jwtAuth = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) throw new CustomError(401, "Unauthorized: No token provided");

    try {
        const payload = jwt.verify(token, 'SECRET_KEY_123');
        req.userId = payload.userId;
    } catch (err) {
        throw new CustomError(401, "Invalid Token");
    }
    next();
};
export default jwtAuth;