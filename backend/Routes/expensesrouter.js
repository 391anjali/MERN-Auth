const { fetchexpenses, addexpenses, deleteexpenses } = require('../Controllers/expensesController');

const router = require('express').Router();

router.get('/', fetchexpenses);
router.post('/', addexpenses);
router.delete('/:expenseId', deleteexpenses);

module.exports = router;