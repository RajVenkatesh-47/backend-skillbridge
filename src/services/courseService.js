import api from './api';

export const courseService = {
    getAllCourses: async () => {
        return await api.get('/courses');
    },
    getCourseById: async (id) => {
        return await api.get(`/courses/${id}`);
    },
    getCourseLessons: async (courseId) => {
        return await api.get(`/courses/${courseId}/lessons`);
    },
    getCoursesByCategory: async (category) => {
        return await api.get(`/courses/category/${category}`);
    }
};
