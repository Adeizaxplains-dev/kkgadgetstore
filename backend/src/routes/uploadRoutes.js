import { Router } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 8 }, fileFilter: (_req, file, cb) => {
  if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true);
  else cb(new Error('Only JPG, PNG and WebP images are allowed'));
} });
router.post('/', requireAdmin, upload.array('images', 8), async (req, res, next) => {
  try {
    const uploaded = await Promise.all((req.files || []).map(file => new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'kelly-kings/products', resource_type: 'image' }, (error, result) => error ? reject(error) : resolve({ url: result.secure_url, publicId: result.public_id }));
      stream.end(file.buffer);
    })));
    res.status(201).json({ images: uploaded });
  } catch (error) { next(error); }
});
export default router;
