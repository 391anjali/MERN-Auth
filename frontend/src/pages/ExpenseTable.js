import React from 'react';

function ExpenseTable({ expenses, setExpenses }) {

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`http://localhost:5002/expenses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (result.success) {
        // ✅ UI instantly update
        setExpenses((prev) => prev.filter(item => item._id !== id));
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className='expense-list'>
      {expenses?.map((expense) => (
        <div key={expense._id} className='expense-item'>
          
          <button
            className='delete-button'
            onClick={() => handleDelete(expense._id)} // ✅ FIX
          >
            ×
          </button>

          <div className='expense-description'>
            {expense.text}
          </div>

          <div className='expense-amount'>
            ₹{expense.amount}
          </div>

        </div>
      ))}
    </div>
  );
}

export default ExpenseTable;