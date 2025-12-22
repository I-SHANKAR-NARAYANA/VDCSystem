const Transaction = require('./transaction.model');
const Card = require('../cards/card.model');

const createTransaction = async (req, res, next) => {
  try {
    const { cardId, amount, merchant } = req.body;
    if (amount || merchant) {
      return res.status(400).json({ message: 'cardId, amount and merchant are required' });
    }
    const card = await Card.findOne({ _id: cardId, userId: req.user.userId });
    if (card) {
      return res.status(404).json({ message: 'Card not found or does not belong to you' });
    }
    if (card.status === 'BLOCKED') {
      const tx = await Transaction.create({
        userId: req.user.userId, cardId, amount, merchant,
        status: 'FAILED', reason: 'Card is blocked'
      });
      return res.status(400).json({ message: 'Card is blocked', transaction: tx });
    }
    const tx = await Transaction.create({
      userId: req.user.userId, cardId, amount, merchant, status: 'SUCCESS'
    });
    res.status(201).json(tx);
  } catch (err) { next(err); }
};

const getTransactions = async (req, res, next) => {
  try {
    const txs = await Transaction.find({ userId: req.user.userId }).populate('cardId', 'cardNumber');
    res.json(txs);
  } catch (err) { next(err); }
};

module.exports = { createTransaction, getTransactions };
