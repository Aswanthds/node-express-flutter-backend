const express = require('express');
const router = express.Router();
const apiTransactionController = require('../controllers/apiTransactionController');
const verifyJWT = require('../middleware/verifyJWT');

router.get('/', verifyJWT, apiTransactionController.showHome);
router.delete('/:id', verifyJWT, apiTransactionController.deleteTrasaction);
router.post('/', verifyJWT, apiTransactionController.addTransaction);
router.put('/:id', verifyJWT, apiTransactionController.editTransaction);
router.get('/:id', verifyJWT, apiTransactionController.showEditTransaction);




module.exports = router;