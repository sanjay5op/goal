const multer = require('multer');
const AppError = require('../utils/AppError');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (allowedImageTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  cb(
    new AppError('Invalid file type. Only JPEG, PNG, and WebP images are allowed.', 400),
    false,
  );
};

const uploadSingle = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
}).single('proof');

const uploadMultiple = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
}).array('images', 5);

module.exports = { uploadSingle, uploadMultiple };
