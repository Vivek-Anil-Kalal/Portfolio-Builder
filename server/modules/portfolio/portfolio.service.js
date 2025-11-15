const Portfolio = require("./portfolio.model");
const User = require("./user.model");
const { uploadImage } = require("../../middleware/upload");
const generateSlug = require("../../utils/slugGenerator");
const { BAD_REQUEST, NOT_FOUND } = require("../../config/constants/httpStatus");
const {
  INVALID_INPUT,
  PORTFOLIO_NOT_FOUND,
} = require("../../config/constants/errorMessages");

// Helper to process images in projects/reviews
const processImages = async (items, imageField) => {
  for (let item of items) {
    if (item[imageField]?.buffer) {
      // Assuming multer fields
      item[imageField] = await uploadImage(item[imageField]);
    }
  }
};

const createPortfolio = async (data) => {
  if (!data.firstName || !data.lastName|| !data.yearsExperience || !data.designation || !data.about) {
    throw Object.assign(new Error(INVALID_INPUT), { status: BAD_REQUEST });
  }

  // Process images
  if (data.projects) await processImages(data.projects, "thumbnail");
  // if (data.reviews) await processImages(data.reviews, "image");

  // Generate unique slug
  let slug = generateSlug(data.firstName + data.lastName);
  let existing = await Portfolio.findOne({ slug });
  let counter = 1;
  while (existing) {
    slug = generateSlug(`${data.firstName + data.lastName}-${counter}`);
    existing = await Portfolio.findOne({ slug });
    counter++;
  }
  const user = await new User({
    firstName: data.firstName, lastName: data.lastName, email: data.email
  }).save();
  const userId = user._id;
  if (!userId) throw Object.assign(new Error(INVALID_INPUT), { status: BAD_REQUEST
  });
  const portfolio = new Portfolio({ ...data, user: userId, slug });
  await portfolio.save();

  // Link to user
  await User.findByIdAndUpdate(userId, { portfolio: portfolio._id });

  const populatedPortfolio = await Portfolio
    .findById(portfolio._id)
    .populate({
      path: 'user',
      select: 'firstName lastName email', // pick the fields you want
    })
    .lean()
  return { portfolio : populatedPortfolio, uniqueLink: `/portfolio/${portfolio.slug}` };
};

const updatePortfolio = async (userId, data) => {
  const portfolio = await Portfolio.findOne({ user: userId });
  if (!portfolio)
    throw Object.assign(new Error(PORTFOLIO_NOT_FOUND), { status: NOT_FOUND });

  // Process new images if provided
  if (data.projects) await processImages(data.projects, "thumbnail");
  if (data.reviews) await processImages(data.reviews, "image");

  Object.assign(portfolio, data);
  await portfolio.save();
  return portfolio;
};

const getPortfolioBySlug = async (slug) => {
  const portfolio = await Portfolio.findOne({ slug }).populate("user", "firstName lastName email");
  if (!portfolio)
    throw Object.assign(new Error(PORTFOLIO_NOT_FOUND), { status: NOT_FOUND });
  // Calculate projectsCount if needed
  portfolio.projectsCount = portfolio.projects.length;
  return portfolio;
};

module.exports = { createPortfolio, updatePortfolio, getPortfolioBySlug };
