import { useNavigate } from 'react-router-dom';
import { User, Award, BookOpen, Flame, Settings, LogOut, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
      logout();
      navigate('/login');
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column - User Info */}
        <div className="w-full md:w-1/3 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-24 h-24 rounded-full bg-blue-100 mx-auto flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-blue-600">
                {user.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 mb-6">{user.email}</p>
            <Button variant="outline" className="w-full mb-3 gap-2">
              <Settings className="h-4 w-4" /> Edit Profile
            </Button>
            <Button variant="ghost" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 gap-2" onClick={handleLogout}>
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Learning Preferences</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Primary Language</label>
                <div className="mt-1 p-3 bg-gray-50 rounded-lg border border-gray-200 flex justify-between items-center">
                  <span className="text-gray-900">{user.preferred_language === 'en' ? 'English' : user.preferred_language}</span>
                  <Button variant="ghost" size="sm">Change</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Achievements */}
        <div className="w-full md:w-2/3 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-10 h-10 rounded-full bg-orange-100 mx-auto flex items-center justify-center mb-2">
                <Flame className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{user.learning_streak}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Day Streak</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-10 h-10 rounded-full bg-blue-100 mx-auto flex items-center justify-center mb-2">
                <StarIcon className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{user.learning_streak * 10}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Points</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-10 h-10 rounded-full bg-green-100 mx-auto flex items-center justify-center mb-2">
                <BookOpen className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Courses</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-10 h-10 rounded-full bg-purple-100 mx-auto flex items-center justify-center mb-2">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Certificates</div>
            </div>
          </div>

          {/* Certificates */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-600" /> Your Certificates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-4 flex gap-4 items-center hover:border-blue-300 transition-colors cursor-pointer group">
                  <div className="w-16 h-12 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center border border-gray-200">
                    <Award className="h-6 w-6 text-gray-400 group-hover:text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Python Basics</h4>
                    <p className="text-xs text-gray-500 mt-1">Issued: Oct 2023</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600" /> Achievements
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col items-center p-4 border border-gray-100 rounded-xl bg-gray-50">
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mb-3">
                    <StarIcon className="h-6 w-6 text-yellow-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 text-sm text-center">Top 10%</h4>
                  <p className="text-xs text-gray-500 text-center mt-1">In SQL Course</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Quick Star icon component for reuse here
function StarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
