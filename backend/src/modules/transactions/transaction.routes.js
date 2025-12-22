const router = require('express').Router();
const authenticate = require('../../middleware/auth.middleware');
const { createTransaction, getTransactions } = require('./transaction.controller');
router.use(authenticate);
router.post('/', createTransaction);
router.get('/', getTransactions);
module.exports = router;
