import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpenseTable from './ExpenseTable'; // ✅ import
import 'react-toastify/dist/ReactToastify.css';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const user = localStorage.getItem('loggedInUser');
        if (!user) {
            navigate('/login');
        } else {
            setLoggedInUser(user);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear();
        handleSuccess('User Logged out');
        navigate('/login');
    };

    const fetchExpenses = async () => {
        try {
            const token = localStorage.getItem('token');

            const response = await fetch(`${APIUrl}/expenses`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const result = await response.json();
            console.log("API Result:", result);

            if (result.success) {
                setExpenses(result.data);
            }

        } catch (err) {
            handleError(err);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Welcome {loggedInUser}</h1>

            <button onClick={handleLogout}>Logout</button>

            <h2>Your Expenses</h2>

            {expenses.length === 0 ? (
                <p>No Expenses Found</p>
            ) : (
                <ExpenseTable 
                    expenses={expenses} 
                    setExpenses={setExpenses} 
                />
            )}

            <ToastContainer />
        </div>
    );
}

export default Home;