const { register, login } = require("./auth.service");
const { OK, CREATED } = require("../../config/constants/httpStatus");

const registerController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await register(email, password);
    return res.status(CREATED).json(user);
  } catch (err) {
    return next(err);
  }
};

const loginController = async (req, res, next) => {
  try {
    const data = await login(req.body);
    res.status(OK).json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = { registerController, loginController };
