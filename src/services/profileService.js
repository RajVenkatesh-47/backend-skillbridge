import api from './api';

export const profileService = {
    getProfile: async () => {
        return await api.get('/users/profile');
    },
    updateProfile: async (data) => {
        return await api.put('/users/profile', data);
    },
    getCertificates: async () => {
        return await api.get('/certificates');
    }
};
