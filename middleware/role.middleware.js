import APIError from "../utils/APIError.js";

export const roleMiddleware = (...roles) => {
    return (req, res, next) => {
        const userRole = req.user.role;
        if (roles.includes(userRole)) {
            next();
        } else {
            next(new APIError(403, "Forbidden: You don't have enough permission to access this resource", false));
        }
    };
};
