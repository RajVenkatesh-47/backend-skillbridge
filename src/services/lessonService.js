import api from './api';

export const lessonService = {
    getLessonById: async (id) => {
        return await api.get(`/lessons/${id}`);
    }
};
