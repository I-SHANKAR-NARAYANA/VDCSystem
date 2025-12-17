const Card = require('./card.model');
const { generateCardNumber, generateCVV, generateExpiry } = require('../../utils/generateCard');

const createCard = async (req, res, next) => {
  try {
    const { spendingLimit } = req.body;
    const card = await Card.create({
      userId: req.user.userId,
      cardNumber: generateCardNumber(),
      expiryDate: generateExpiry(),
      cvv: generateCVV(),
      spendingLimit: spendingLimit || 10000
    });
    res.status(201).json(card);
  } catch (err) { next(err); }
};

const getCards = async (req, res, next) => {
  try {
    const cards = await Card.find({ userId: req.user.userId });
    res.json(cards);
  } catch (err) { next(err); }
};

const blockCard = async (req, res, next) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user.userId });
    if ( 'Card not found' });
    card.status = 'BLOCKED';
    await card.save();
    res.json({ message: 'Card blocked', card });
  } catch (err) { next(err); }
};

const unblockCard = async (req, res, next) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user.userId });
    if ( 'Card not found' });
    card.status = 'ACTIVE';
    await card.save();
    res.json({ message: 'Card unblocked', card });
  } catch (err) { next(err); }
};

module.exports = { createCard, getCards, blockCard, unblockCard };
