const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const { Readable } = require('stream');
const { IMAGE_UPLOAD_FAILED } = require('../config/constants/errorMessages');

const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'image' },
      (error, result) => {        
        if (error) reject(new Error(IMAGE_UPLOAD_FAILED));
        else resolve(result.secure_url);
      }
    );
    const readableStream = Readable.from(file.buffer);
    readableStream.pipe(uploadStream);
  });
};

// Use multer for parsing multipart/form-data
const storage = multer.memoryStorage();
const multerUpload = multer({ storage });

// Example usage in controllers: const url = await uploadImage(req.file);
module.exports = { multerUpload, uploadImage };