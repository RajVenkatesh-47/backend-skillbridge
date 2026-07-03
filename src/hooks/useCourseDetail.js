import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';

export const useCourseDetail = (courseId) => {
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCourseDetail = async () => {
            if (!courseId) return;
            setLoading(true);
            try {
                const [courseRes, lessonsRes] = await Promise.all([
                    courseService.getCourseById(courseId),
                    courseService.getCourseLessons(courseId)
                ]);

                if (courseRes.success && lessonsRes.success) {
                    setCourse(courseRes.data);
                    setLessons(lessonsRes.data);
                } else {
                    setError(courseRes.message || lessonsRes.message);
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch course details');
            } finally {
                setLoading(false);
            }
        };

        fetchCourseDetail();
    }, [courseId]);

    return { course, lessons, loading, error };
};
