

const verifyAuth = (req, res, next) => {
    if (req.session.user) {
        next(); 
    } else {
        res.status(401).json({ 
            success: false, 
            message: "Unauthorized: Please log in first" 
        });
    }
};

module.exports = verifyAuth;