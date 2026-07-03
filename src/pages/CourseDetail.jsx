import { useParams, Link } from 'react-router-dom';
import { Star, Clock, BookOpen, Users, CheckCircle, PlayCircle, Globe } from 'lucide-react';
import Button from '../components/ui/Button';
import { useCourseDetail } from '../hooks/useCourseDetail';
import Loading from '../components/ui/Loading';
import ErrorComponent from '../components/ui/ErrorComponent';

export default function CourseDetail() {
  const { id } = useParams();
  const { course, lessons, loading, error } = useCourseDetail(id);

  if (loading) return <Loading />;
  if (error || !course) return <ErrorComponent message={error || "Course not found"} />;

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Course Header */}
      <div className="bg-blue-900 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                <span className="bg-blue-800 text-blue-100 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                  {course.category}
                </span>
                <span className="flex items-center text-sm text-amber-400 font-medium">
                  <Star className="h-4 w-4 fill-current mr-1" />
                  4.8 (1,234 students)
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {course.title}
              </h1>
              <p className="text-lg text-blue-100 max-w-2xl">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-blue-100">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {course.total_lessons} Lessons
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  6 Languages
                </div>
              </div>
            </div>

            {/* Floating Action Card */}
            <div className="w-full lg:w-96 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 text-gray-900 lg:-mb-32 relative z-10">
              <img 
                src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
                alt={course.title || 'Course'} 
                className="w-full h-56 object-cover" 
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="p-6 space-y-6">
                <div className="text-3xl font-bold text-gray-900">Free</div>
                
                {lessons.length > 0 && (
                  <Link to={`/lesson/${lessons[0].id}`} className="block">
                    <Button className="w-full py-4 text-lg">Enroll Now</Button>
                  </Link>
                )}

                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900">This course includes:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><PlayCircle className="h-4 w-4" /> {course.duration} on-demand video</li>
                    <li className="flex items-center gap-2"><Globe className="h-4 w-4" /> AI translated content</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> Certificate of completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:w-2/3 lg:pr-12 space-y-10">
          
          {/* What you'll learn */}
          <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Understand the core principles and apply them to solve real-world problems effectively.
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Syllabus */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
            <div className="space-y-4">
              <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900">All Modules</h3>
                  <span className="text-sm text-gray-500">{course.total_lessons} Lessons</span>
                </div>
                <div className="p-4 space-y-3">
                  {lessons.map((lesson, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <PlayCircle className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                        <span className="text-gray-700">{lesson.title}</span>
                      </div>
                      <Link to={`/lesson/${lesson.id}`} className="opacity-0 group-hover:opacity-100 text-blue-600 font-medium">
                        Preview
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
