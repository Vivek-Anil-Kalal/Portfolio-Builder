const { createPortfolio, updatePortfolio, getPortfolioBySlug } = require('./portfolio.service');
const { CREATED, OK } = require('../../config/constants/httpStatus');
const { multerUpload } = require('../../middleware/upload');

// Use multer for multiple images: e.g., fields for project thumbnails, review images
const upload = multerUpload.fields([
  { name: 'projectThumbnails', maxCount: 10 }, // Array field
  // { name: 'reviewImages', maxCount: 10 },
]);

const createController = async (req, res, next) => {
  try {
    // Map uploaded files to data (req.body.projects/reviews should be JSON strings, parse and attach files)
    const data = req.body;
    data.projects = JSON.parse(data.projects || '[]').map((p, i) => ({ ...p, thumbnail: req.files.projectThumbnails?.[i] }));
    // data.reviews = JSON.parse(data.reviews || '[]').map((r, i) => ({ ...r, image: req.files.reviewImages?.[i] }));
    
    const result = await createPortfolio(data);
    res.status(CREATED).json(result);
  } catch (err) {
    next(err);
  }
};

const updateController = async (req, res, next) => {
  try {
    const data = req.body;
    data.projects = JSON.parse(data.projects || '[]').map((p, i) => ({ ...p, thumbnail: req.files.projectThumbnails?.[i] }));
    data.reviews = JSON.parse(data.reviews || '[]').map((r, i) => ({ ...r, image: req.files.reviewImages?.[i] }));
    
    const portfolio = await updatePortfolio(req.user.id, data);
    res.status(OK).json(portfolio);
  } catch (err) {
    next(err);
  }
};

const getController = async (req, res, next) => {
  try {
    const portfolio = await getPortfolioBySlug(req.params.slug);
    res.status(OK).json(portfolio);
  } catch (err) {
    next(err);
  }
};

module.exports = { createController, updateController, getController, upload };