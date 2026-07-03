import { useState, useEffect } from 'react';
import { progressService } from '../services/progressService';
import { useAuth } from './useAuth';
import { useCourses } from './useCourses';

export const useDashboardData = () => {
    const { user } = useAuth();
    const { courses, loading: coursesLoading } = useCourses();
    const [progress, setProgress] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProgress = async () => {
            if (!user) return;
            try {
                const res = await progressService.getAllProgress();
                if (res.success) {
                    setProgress(res.data);
                } else {
                    setError(res.message);
                }
            } catch (err) {
                setError(err.message || 'Failed to fetch progress');
            } finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, [user]);

    // Compute in-progress courses and recommended courses
    const inProgressCourseIds = new Set(progress.map(p => p.course_id));
    
    const inProgressCourses = courses.filter(c => inProgressCourseIds.has(c.id)).map(course => {
        // Calculate progress percentage for this course based on lessons
        const courseProgress = progress.filter(p => p.course_id === course.id);
        const totalProgress = courseProgress.reduce((sum, p) => sum + p.progress_percentage, 0);
        const avgProgress = course.total_lessons > 0 ? Math.round(totalProgress / course.total_lessons) : 0;
        return { ...course, progress: avgProgress };
    });

    const recommendedCourses = courses.filter(c => !inProgressCourseIds.has(c.id)).slice(0, 3).map(course => ({
        ...course, progress: 0
    }));

    return { user, inProgressCourses, recommendedCourses, loading: loading || coursesLoading, error };
};
