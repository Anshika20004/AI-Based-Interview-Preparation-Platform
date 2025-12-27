// backend/routes/resumeRoutes.js
const multer = require('multer');
const upload = multer({ dest: 'uploads/resumes/' });
const { uploadResume } = require('../controllers/resumeController');

router.post('/upload', verifyToken, upload.single('resume'), uploadResume);
