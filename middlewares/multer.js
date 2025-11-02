import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
 /*  console.log(req.files); */
  if(file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only images are allowed'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});

export default upload;
