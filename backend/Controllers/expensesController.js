const Expense = require('../Models/Expense');

// GET all expenses
const fetchexpenses = async (req, res) => {
    try {

        const expenses = await Expense.find({ user: req.user._id });

        res.json({
            success: true,
            data: expenses
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// ADD expense
const addexpenses = async (req, res) => {
    try {

        console.log("USER:", req.user); // debug

        const newExpense = new Expense({
            ...req.body,
            user: req.user._id
        });

        await newExpense.save();

        res.json({
            success: true,
            message: "Expense added successfully",
            data: newExpense
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// DELETE expense
const deleteexpenses = async (req, res) => {
    try {

        await Expense.findByIdAndDelete(req.params.expenseId);

        res.json({
            success: true,
            message: "Expense deleted"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = {
    fetchexpenses,
    addexpenses,
    deleteexpenses
};