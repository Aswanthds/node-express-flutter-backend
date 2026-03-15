const express = require('express');
const db = require('../db');
const router = express.Router();
const upload = require('../middleware/upload'); // Import our new middleware
const verifyJWT = require('../middleware/verifyJWT'); // Protect the route!

// 'profilePic' is the NAME of the field in the Postman/Flutter request
router.post('/upload-profile', verifyJWT, upload.single('profilePic'), async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // This is the URL your Flutter app will use to show the image
    const imageUrl = `/uploads/${req.file.filename}`;

    try {
        await db.query("UPDATE users SET profile_pic = ? WHERE id = ? ", [imageUrl, req.user.id]);

        res.json({
            success: true,
            message: "Image uploaded successfully!",
            user: {
                ...req.user,
                profile_pic: imageUrl
            }
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
});

module.exports = router;
