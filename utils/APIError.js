// class APIError extends Error {
//     constructor(statusCode, success, message) {
//         super(message);
//         this.success = success;
//         this.statusCode = statusCode;
//     }
// }
// export default APIError;

class APIError extends Error {
    constructor(statusCode, message, error = [], stack = '') {
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false
        this.error = error

        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export default APIError