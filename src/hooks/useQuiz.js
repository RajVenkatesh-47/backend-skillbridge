import { useState, useEffect } from 'react';
import { quizService } from '../services/quizService';

export const useQuiz = (lessonId) => {
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchQuiz = async () => {
            if (!lessonId) return;
            setLoading(true);
            try {
                const res = await quizService.getLessonQuiz(lessonId);
                if (res.success) {
                    setQuiz(res.data);
                } else {
                    setError(res.message);
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch quiz');
            } finally {
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [lessonId]);

    return { quiz, loading, error };
};
