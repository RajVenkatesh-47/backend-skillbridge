import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Target as TargetIcon, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import CourseCard from '../components/CourseCard';
import { useDashboardData } from '../hooks/useDashboardData';
import Loading from '../components/ui/Loading';
import ErrorComponent from '../components/ui/ErrorComponent';

export default function Dashboard() {
  const { user, inProgressCourses, recommendedCourses, loading, error } = useDashboardData();

  if (loading) return <div className="min-h-screen pt-20"><Loading /></div>;
  if (error) return <ErrorComponent message={error} />;
  
  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-500 mt-1">Ready to learn something new today?</p>
        </div>
        
        {/* Quick Stats */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-xl border border-orange-100">
            <Flame className="h-5 w-5 text-orange-500" />
            <div>
              <div className="text-sm font-bold text-gray-900">{user.learning_streak} Days</div>
              <div className="text-xs text-orange-600 font-medium">Streak</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
            <Trophy className="h-5 w-5 text-blue-500" />
            <div>
              <div className="text-sm font-bold text-gray-900">{user.learning_streak * 10}</div>
              <div className="text-xs text-blue-600 font-medium">Points</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          {/* Continue Learning */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
            </div>
            {inProgressCourses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {inProgressCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8 text-center">
                <BookOpen className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                <h3 className="text-gray-900 font-medium mb-1">No courses in progress</h3>
                <p className="text-gray-500 text-sm mb-4">Start a course to see your progress here.</p>
                <Link to="/courses">
                  <Button>Browse Courses</Button>
                </Link>
              </div>
            )}
          </section>

          {/* Recommended for You */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
              <Link to="/courses" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recommendedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Daily Goal */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <TargetIcon className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Daily Goal</h3>
            </div>
            
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">30 mins learning</span>
              <span className="font-medium text-gray-900">20 / 30 min</span>
            </div>
            
            <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '66%' }}></div>
            </div>

            <Button className="w-full" variant="outline">Update Goal</Button>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Achievements</h3>
            <div className="space-y-4">
              {[1, 2].map((_, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Fast Learner</h4>
                    <p className="text-xs text-gray-500">Completed 3 lessons in a day</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/profile" className="mt-4 block text-center text-sm font-medium text-blue-600 hover:text-blue-700">
              View all achievements
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
