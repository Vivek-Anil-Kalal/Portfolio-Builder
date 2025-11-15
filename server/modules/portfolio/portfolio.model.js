const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  link: { type: String, required: true },
  thumbnail: { type: String }, // Cloudinary URL
  technologies: [{ type: String }],
});

const reviewSchema = new mongoose.Schema({
  customerName: { type: String },
  review: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },
  image: { type: String }, // Cloudinary URL
});

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slug: { type: String, unique: true, required: true }, // Unique link: /portfolio/:slug
  yearsExperience: { type: Number, required: true },
  designation: { type: String, required: true },
  about: { type: String, required: true },
  toolsTechnologies: [{ type: String }],
  projects: [projectSchema],
  // reviews: [reviewSchema],
  socials: {
    github: { type: String },
    instagram: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
    // Add more as needed
  },
}, { timestamps: true });

portfolioSchema.index({ slug: 1 }); // For fast lookup by slug

module.exports = mongoose.model('Portfolio', portfolioSchema);