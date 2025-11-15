const { sendMessage } = require('./contact.service');
const { CREATED } = require('../../config/constants/httpStatus');

const sendController = async (req, res, next) => {
  try {
    const result = await sendMessage({ ...req.body, slug: req.params.slug });
    res.status(CREATED).json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { sendController };