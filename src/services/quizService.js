import api from './api';

export const quizService = {
    getLessonQuiz: async (lessonId) => {
        return await api.get(`/lessons/${lessonId}/quiz`);
    },
    submitQuiz: async (courseId, lessonId, quizScore, progressPercentage) => {
        return await api.post(`/quiz/submit`, {
            course_id: courseId,
            lesson_id: lessonId,
            quiz_score: quizScore,
            progress_percentage: progressPercentage
        });
    }
};
