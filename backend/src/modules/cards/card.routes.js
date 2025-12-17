const router = require('express').Router();
const authenticate = require('../../middleware/auth.middleware');
const { createCard, getCards, blockCard, unblockCard } = require('./card.controller');
router.use(authenticate);
router.post('/', createCard);
router.get('/', getCards);
router.patch('/:id/block', blockCard);
router.patch('/:id/unblock', unblockCard);
module.exports = router;
