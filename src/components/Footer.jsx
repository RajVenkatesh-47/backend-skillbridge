import { GraduationCap, Code, MessageCircle, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900 tracking-tight">SkillBridge AI</span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              Empowering learners worldwide with AI-driven multilingual education. Master new skills in your native language.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600">
                <span className="sr-only">Twitter</span>
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600">
                <span className="sr-only">GitHub</span>
                <Code className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600">
                <span className="sr-only">LinkedIn</span>
                <Briefcase className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><Link to="/courses" className="text-sm text-gray-500 hover:text-blue-600">All Courses</Link></li>
              <li><Link to="/categories" className="text-sm text-gray-500 hover:text-blue-600">Categories</Link></li>
              <li><Link to="/learning-paths" className="text-sm text-gray-500 hover:text-blue-600">Learning Paths</Link></li>
              <li><Link to="/pricing" className="text-sm text-gray-500 hover:text-blue-600">Pricing</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/help" className="text-sm text-gray-500 hover:text-blue-600">Help Center</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-500 hover:text-blue-600">FAQ</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-500 hover:text-blue-600">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-sm text-gray-500 hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm text-gray-500 hover:text-blue-600">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} SkillBridge AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
