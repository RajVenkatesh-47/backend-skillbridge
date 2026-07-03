import { Link } from 'react-router-dom';
import { Star, Clock, BookOpen, Users } from 'lucide-react';
import Button from './ui/Button';

export default function CourseCard({ course }) {
  if (!course) return null;
  
  const students = course.students || course.enrolledStudents || 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className="relative h-48 w-full">
        <img 
          src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
          alt={course.title || 'Course'} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
          }}
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 uppercase tracking-wide">
          {course.category || 'General'}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center text-sm text-amber-500 font-medium">
            <Star className="h-4 w-4 fill-current mr-1" />
            {course.rating || 0}
          </span>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">{course.difficulty || 'All Levels'}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {course.title || 'Untitled Course'}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {course.description || 'No description available.'}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 mt-auto">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration || '0h'}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            {course.lessons || 0}
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {students.toLocaleString()}
          </div>
        </div>

        {course.progress !== undefined && course.progress > 0 ? (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-gray-700">Progress</span>
              <span className="font-medium text-blue-600">{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
          </div>
        ) : null}

        <Link to={`/courses/${course.id}`} className="mt-auto block">
          <Button variant="outline" className="w-full">
            {course.progress > 0 && course.progress < 100 ? 'Continue Learning' : 'View Course'}
          </Button>
        </Link>
      </div>
    </div>
  );
}
