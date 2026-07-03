import api from './api';

export const authService = {
    login: async (email, password) => {
        return await api.post('/auth/login', { email, password });
    },
    register: async (name, email, password) => {
        return await api.post('/auth/register', { name, email, password });
    },
    getCurrentUser: async () => {
        return await api.get('/auth/me');
    }
};
