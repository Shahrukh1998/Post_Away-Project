import multer from 'multer';
import fs from 'fs';

// Ensure upload directory exists
const uploadDir = './uploads/';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Using Date.now() is safer than toISOString() on Windows systems
        const name = Date.now() + '-' + file.originalname;
        cb(null, name);
    },
});

export const upload = multer({ storage: storage });