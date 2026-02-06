export class CustomError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

export const errorHandler = (err, req, res, next) => {
    const status = err.statusCode || 500;
    const msg = err.message || "Internal Server Error";
    res.status(status).json({ success: false, msg });
};