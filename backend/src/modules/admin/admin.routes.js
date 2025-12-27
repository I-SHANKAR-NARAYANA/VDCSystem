const router = require('express').Router();
const authenticate = require('../../middleware/auth.middleware');
const authorize = require('../../middleware/role.middleware');
const { getAllUsers } = require('./admin.controller');
router.get('/users', authenticate, authorize('ADMIN'), getAllUsers);
module.exports = router;
