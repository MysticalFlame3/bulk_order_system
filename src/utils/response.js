const success = (res, data, message = 'Success', code = 200) => {
    res.status(code).json({
        status: 'success',
        message,
        data
    });
};

const error = (res, message = 'Internal Server Error', code = 500, errors = null) => {
    res.status(code).json({
        status: 'error',
        message,
        errors
    });
};

module.exports = {
    success,
    error
};
