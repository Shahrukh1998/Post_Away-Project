export const loggerMiddleware = (req, res, next) => {
    // Exclude user routes from logging as per requirement
    if (!req.url.includes('/api/user')) {
        const logData = `URL: ${req.url} - Body: ${JSON.stringify(req.body)}`;
        console.log(`[LOG]: ${logData}`);
    }
    next();
};