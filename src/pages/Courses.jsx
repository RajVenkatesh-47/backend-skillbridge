import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { categories } from '../data/mockData'; // Keeping categories mock for filters
import { useCourses } from '../hooks/useCourses';
import Loading from '../components/ui/Loading';
import ErrorComponent from '../components/ui/ErrorComponent';
import EmptyState from '../components/ui/EmptyState';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const { courses, loading, error } = useCourses(selectedCategory);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesDifficulty;
  });

  if (loading) return <Loading />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Explore Courses</h1>
          <p className="text-gray-500 mt-2">Find the right course to advance your skills</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Filter className="h-4 w-4" /> Category
            </h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  className="text-blue-600 focus:ring-blue-500"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                />
                <span className="text-sm text-gray-700">All Categories</span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    className="text-blue-600 focus:ring-blue-500"
                    checked={selectedCategory === cat.id}
                    onChange={() => setSelectedCategory(cat.id)}
                  />
                  <span className="text-sm text-gray-700">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Difficulty</h3>
            <div className="space-y-2">
              {['all', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'].map((diff) => (
                <label key={diff} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="difficulty"
                    className="text-blue-600 focus:ring-blue-500"
                    checked={selectedDifficulty === diff}
                    onChange={() => setSelectedDifficulty(diff)}
                  />
                  <span className="text-sm text-gray-700">
                    {diff === 'all' ? 'Any Difficulty' : diff}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="flex-1">
          <div className="mb-4 text-sm text-gray-500">
            Showing {filteredCourses.length} result{filteredCourses.length !== 1 ? 's' : ''}
          </div>
          
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={{...course, progress: 0}} />
              ))}
            </div>
          ) : (
            <EmptyState 
              message="No courses found matching your criteria." 
              actionText="Clear Filters"
              actionLink="#"
            />
          )}
        </div>
      </div>
    </div>
  );
}
