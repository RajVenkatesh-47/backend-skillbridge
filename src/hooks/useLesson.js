import { useState, useEffect } from 'react';
import { lessonService } from '../services/lessonService';

export const useLesson = (lessonId) => {
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLesson = async () => {
            if (!lessonId) return;
            setLoading(true);
            try {
                const res = await lessonService.getLessonById(lessonId);
                if (res.success) {
                    setLesson(res.data);
                } else {
                    setError(res.message);
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch lesson');
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [lessonId]);

    return { lesson, loading, error };
};
