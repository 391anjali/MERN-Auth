// src/utils.js
import { toast } from 'react-toastify';

export const handleSuccess = (msg) => {
    toast.success(msg, {
        position: 'top-right'
    });
}

export const handleError = (msg) => {
    toast.error(msg, {
        position: 'top-right'
    });
}

// Update the port here to match your backend
export const APIUrl = 'http://localhost:5002';