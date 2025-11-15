const User = require("./auth.model");
const jwt = require("jsonwebtoken");
const { BAD_REQUEST } = require("../../config/constants/httpStatus.js");
const {
  INVALID_INPUT,
  INVALID_CREDENTIALS,
} = require("../../config/constants/errorMessages.js");

const register = async (email, password) => {
  if (!email || !password)
    throw Object.assign(new Error(INVALID_INPUT), { status: BAD_REQUEST });
  const existingUser = await User.findOne({ email });
  if (existingUser)
    throw Object.assign(new Error("User already exists"), {
      status: BAD_REQUEST,
    });
  const user = new User({ email, password });
  return await user.save();
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw Object.assign(new Error(INVALID_CREDENTIALS), {
      status: BAD_REQUEST,
    });
  }
  const token = user.generateAuthToken();
  return { token };
};

module.exports = { register, login };
