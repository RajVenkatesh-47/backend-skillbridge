import api from './api';

export const progressService = {
    getAllProgress: async () => {
        return await api.get('/progress');
    },
    getCourseProgress: async (courseId) => {
        return await api.get(`/progress/course/${courseId}`);
    },
    completeLesson: async (courseId, lessonId, progressPercentage) => {
        return await api.post(`/progress/complete-lesson`, {
            course_id: courseId,
            lesson_id: lessonId,
            progress_percentage: progressPercentage
        });
    }
};
