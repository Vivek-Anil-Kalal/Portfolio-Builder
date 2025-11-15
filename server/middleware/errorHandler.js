const { INTERNAL_SERVER_ERROR } = require('../config/constants/httpStatus');
const { INTERNAL_ERROR } = require('../config/constants/errorMessages');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || INTERNAL_SERVER_ERROR;
  const message = err.message || INTERNAL_ERROR;  
  res.status(status).json({ message });
};

module.exports = errorHandler;