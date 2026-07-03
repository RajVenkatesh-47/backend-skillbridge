import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';

export const useCourses = (category = null) => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCourses = async () => {
            setLoading(true);
            try {
                let res;
                if (category && category !== 'all') {
                    res = await courseService.getCoursesByCategory(category);
                } else {
                    res = await courseService.getAllCourses();
                }
                if (res.success) {
                    setCourses(res.data);
                } else {
                    setError(res.message);
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch courses');
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [category]);

    return { courses, loading, error };
};
