import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor for API calls
api.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    response => {
        // We always expect standard wrapper { success, message, data }
        if (response.data && response.data.success !== undefined) {
             return response.data; // Return the body directly
        }
        return response; // Fallback
    },
    error => {
        if (error.response && error.response.status === 401) {
            // Force logout
            localStorage.removeItem('token');
            // Can't use useNavigate here easily, but state will update or we can reload
            if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;
