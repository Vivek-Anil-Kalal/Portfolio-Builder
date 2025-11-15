const ContactMessage = require('./contact.model');
const Portfolio = require('../portfolio/portfolio.model');
const { BAD_REQUEST, NOT_FOUND } = require('../../config/constants/httpStatus');
const { INVALID_INPUT, PORTFOLIO_NOT_FOUND } = require('../../config/constants/errorMessages');

const sendMessage = async ({ slug, senderEmail, message }) => {
  if (!senderEmail || !message) throw Object.assign(new Error(INVALID_INPUT), { status: BAD_REQUEST });
  const portfolio = await Portfolio.findOne({ slug });
  if (!portfolio) throw Object.assign(new Error(PORTFOLIO_NOT_FOUND), { status: NOT_FOUND });
  const contact = new ContactMessage({ portfolio: portfolio._id, senderEmail, message });
  await contact.save();
  return { message: 'Message sent successfully' };
};

module.exports = { sendMessage };