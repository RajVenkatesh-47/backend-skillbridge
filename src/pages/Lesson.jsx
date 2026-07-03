import { Link, useParams } from 'react-router-dom';
import { PlayCircle, CheckCircle, Brain, Code, Lightbulb, FileText, ChevronLeft, ChevronRight, Bookmark, Download } from 'lucide-react';
import Button from '../components/ui/Button';
import LanguageSelector from '../components/LanguageSelector';
import { useLesson } from '../hooks/useLesson';
import Loading from '../components/ui/Loading';
import ErrorComponent from '../components/ui/ErrorComponent';

export default function Lesson() {
  const { id } = useParams();
  const { lesson, loading, error } = useLesson(id);

  if (loading) return <div className="min-h-screen pt-20"><Loading /></div>;
  if (error || !lesson) return <ErrorComponent message={error || "Lesson not found"} />;

  // Split summary string by newlines if it's a single string
  const summaryList = lesson.summary ? lesson.summary.split('\n').filter(Boolean) : [];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] bg-gray-50">
      {/* Left Sidebar - Curriculum */}
      <aside className="w-full md:w-80 bg-white border-r border-gray-100 flex-shrink-0 hidden md:block overflow-y-auto">
        <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <Link to="/courses/1" className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Course
          </Link>
          <h2 className="font-bold text-gray-900 mt-4">Module 1: Introduction</h2>
        </div>
        <div className="p-2 space-y-1">
          <div className="p-3 bg-blue-50 border-l-4 border-blue-600 rounded-r-lg">
            <div className="flex items-start gap-3">
              <PlayCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900 leading-snug">{lesson.title}</p>
                <p className="text-xs text-blue-600 mt-1">Current</p>
              </div>
            </div>
          </div>
          <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600 leading-snug">Setting up the Database</p>
                <p className="text-xs text-gray-400 mt-1">15 mins</p>
              </div>
            </div>
          </div>
          <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
            <div className="flex items-start gap-3">
              <PlayCircle className="h-5 w-5 text-gray-300 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600 leading-snug">Filtering Data with WHERE</p>
                <p className="text-xs text-gray-400 mt-1">20 mins</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-[calc(100vh-64px)] overflow-hidden">
        {/* Top bar for mobile and language selector */}
        <div className="bg-white border-b border-gray-100 p-4 flex justify-between items-center sticky top-0 z-10">
          <div className="md:hidden">
            <Link to="/courses/1" className="text-sm text-blue-600 font-medium">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </div>
          <h1 className="text-lg font-bold text-gray-900 md:hidden truncate mx-4">
            {lesson.title}
          </h1>
          <div className="flex items-center gap-4 ml-auto">
            <button className="text-gray-400 hover:text-gray-600">
              <Bookmark className="h-5 w-5" />
            </button>
            <LanguageSelector />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:px-12 bg-gray-50">
          <div className="max-w-3xl mx-auto space-y-8 pb-20">
            <h1 className="text-3xl font-extrabold text-gray-900 hidden md:block">
              {lesson.title}
            </h1>

            {/* Content Explanation */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-blue-900 mb-3 text-lg">Explanation</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                {lesson.content}
              </p>
            </div>

            {/* Code Example */}
            {lesson.code_example && (
                <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-sm">
                  <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Code className="h-4 w-4" /> Code Example
                    </div>
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  <div className="p-6">
                    <pre className="text-blue-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                      {lesson.code_example}
                    </pre>
                  </div>
                </div>
            )}

            {/* Real World Example */}
            {lesson.real_world_example && (
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="h-5 w-5 text-amber-500" />
                    <h3 className="font-bold text-gray-900 text-lg">Real World Scenario</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {lesson.real_world_example}
                  </p>
                </div>
            )}

            {/* Summary */}
            {summaryList.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="h-5 w-5 text-green-500" />
                    <h3 className="font-bold text-gray-900 text-lg">Key Takeaways</h3>
                  </div>
                  <ul className="space-y-3">
                    {summaryList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
            )}
            
            {/* Action Card: Quiz Preview */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">Ready to test your knowledge?</h3>
                <p className="text-blue-100">Take a quick 5-question quiz to earn points.</p>
              </div>
              <Link to={`/lesson/${lesson.id}/quiz`} className="w-full sm:w-auto">
                <Button className="bg-white text-blue-600 hover:bg-gray-50 w-full">Start Quiz</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0 z-10 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <Button variant="outline" className="gap-2">
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <div className="flex gap-3">
            <Button variant="ghost" className="hidden sm:flex gap-2">
              <Download className="h-4 w-4" /> Notes
            </Button>
            <Link to="/lesson/2">
              <Button className="gap-2">
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
