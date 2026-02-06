import UserModel from './user.model.js';
import jwt from 'jsonwebtoken';
import { CustomError } from '../../middlewares/error-handler.middleware.js';

export default class UserController {
    signup(req, res) {
        const { name, email, password } = req.body;
        const user = UserModel.signup(name, email, password);
        res.status(201).json({ success: true, msg: "User registered", user });
    }

    signin(req, res) {
        const { email, password } = req.body;
        const user = UserModel.signin(email, password);
        
        if (!user) {
            throw new CustomError(401, "Invalid credentials");
        }

        // Generate Token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            'SECRET_KEY_123',
            { expiresIn: '1h' }
        );

        res.status(200).json({ success: true, msg: "Login successful", token });
    }
}