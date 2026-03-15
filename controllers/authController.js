const bcrypt = require('bcrypt');
const db = require('../db');
const jwt = require('jsonwebtoken');


const showLogin = (req, res) => {
    res.json({
        success: true
    });
}

const showSignUp = (req, res) => {
    res.json({
        success: true,
        message: 'User singed Succesfully'
    });
}

const showRoot = (req, res) => {
    if (req.session.user) {
        res.json({ success: true, user: req.session.user, message: 'Already logged in' });
    } else {
        res.status(401).json({ success: false, message: 'Not logged in' });
    }
}

const handleLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        if (rows.length > 0 && await bcrypt.compare(password, rows[0].password)) {
            req.session.user = rows[0].username;

            // SECURITY FIX: Don't send the password hash!
            const { password: _, ...user } = rows[0];

            const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1h' });



            res.json({
                success: true, data: {
                    'data': user,
                    'token': token
                }, message: 'Login successful'
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid username or password' });
        }
    } catch (err) {
        console.error('Database Error:', err);
        res.status(500).json({ success: false, message: 'Service temporarily unavailable' });
    }
}

const handleSignUp = async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.query(
            'INSERT INTO  users  (username,password) VALUES (?,?)',
            [username, hashedPassword]
        );
        res.status(201).json({ success: true, message: 'Registration successful' });

    } catch (err) {
        console.error('Database Error:', err);

        if (err.code == 'ER_DUP_ENTRY') {
            return res.status(400).json({ success: false, message: 'Username already exists' });
        }
        res.status(500).json({ success: false, message: 'Service temporarily unavailable' });
    }
}

const handleLogout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return console.log(err);
        }
        res.json({ success: true, message: 'Logout successful' });
    });
}

module.exports = {
    showLogin,
    showSignUp,
    handleLogin,
    handleSignUp,
    handleLogout,
    showRoot
}

