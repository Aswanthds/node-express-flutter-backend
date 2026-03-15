const db = require('../db');





// 2. Home (Protected)
const showHome = async (req, res) => {
    try {
        const query = `
            SELECT 
                t.*,             -- Get all columns from Transactions
                c.name AS category_name  -- Get the matching Name from Categories
            FROM transactions t 
            LEFT JOIN categories c ON t.category_id = c.id
            WHERE t.user_id = ?
        `;
        const [rows] = await db.query(query, [req.user.id]);
        res.json({
            success: true,
            transactions: rows
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error Getting Transactions" });
    }
};


// Delete Transaction
const deleteTrasaction = async (req, res) => {
    const transactionId = req.params.id;

    try {
        const [result] = await db.query('DELETE FROM transactions WHERE id = ? AND user_id = ?', [transactionId, req.user.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Transaction not found or unauthorized" });
        }
        res.json({
            success: true,
            message: "Transaction deleted successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error deleting Record" });
    }
};


const addTransaction = async (req, res) => {

    const { product, status, amount, category_id } = req.body;
    const date = new Date().toISOString().slice(0, 10);

    // Validation check inside your controller methods:
    if (!product || product.trim() === "" || amount <= 0 || isNaN(amount)) {
        return res.status(400).json({ success: false, message: "Product name is required and amount must be positive!" });
    }

    try {
        await db.query("INSERT INTO transactions (product,date,status,amount,user_id,category_id) VALUES (?,?,?,?,?,?)", [product, date, status, amount, req.user.id, category_id]);
        res.status(201).json({
            success: true,
            message: "Transaction added successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Error Adding Transaction" });
    }
};


const showEditTransaction = async (req, res) => {
    const id = req.params.id;

    try {
        const [rows] = await db.query('SELECT * FROM transactions WHERE id = ? AND user_id = ?', [id, req.user.id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: "Transaction not found or unauthorized" });
        }
        res.json({

            success: true,
            transaction: rows[0]
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error Getting Transaction" });
    }
}

const editTransaction = async (req, res) => {
    const transactionId = req.params.id;

    const { product, status, amount, category_id } = req.body;

    if (!product || product.trim() === "" || amount <= 0 || isNaN(amount)) {
        return res.status(400).json({ success: false, message: "Product name is required and amount must be positive!" });
    }

    try {
        await db.query('UPDATE transactions SET product= ?,status= ?,amount= ?,category_id= ? WHERE id = ? AND user_id = ?', [product, status, amount, category_id, transactionId, req.user.id]);
        res.json({ success: true, message: "Transaction updated successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error updating Record" });
    }
};

module.exports = {
    showHome,
    deleteTrasaction,
    addTransaction,
    editTransaction,
    showEditTransaction,
};