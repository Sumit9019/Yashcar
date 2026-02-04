import express from 'express';
import multer from 'multer';
import { authenticate } from '../middleware/auth.js';
import { uploadMultipleImages, uploadImage } from '../config/cloudinary.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new Error('Only images are allowed'), false);
    }
});

router.post('/images', authenticate, upload.array('images', 10), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, error: 'No images uploaded' });
        }

        const fileBuffers = req.files.map(file => file.buffer);
        const results = await uploadMultipleImages(fileBuffers, { folder: 'alambazar/cars' });

        const images = results.map(r => ({
            url: r.secure_url,
            publicId: r.public_id
        }));

        res.json({ success: true, data: { images } });
    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/single', authenticate, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No image uploaded' });
        }

        const result = await uploadImage(req.file.buffer, { folder: 'alambazar/cars' });
        res.json({
            success: true,
            data: {
                url: result.secure_url,
                publicId: result.public_id
            }
        });
    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
