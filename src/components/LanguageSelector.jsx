import { useState } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { cn } from '../utils/cn';

const languages = [
  { id: 'en', name: 'English' },
  { id: 'te', name: 'Telugu' },
  { id: 'hi', name: 'Hindi' },
  { id: 'ta', name: 'Tamil' },
  { id: 'kn', name: 'Kannada' },
  { id: 'ml', name: 'Malayalam' },
];

export default function LanguageSelector({ className }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
      >
        <Globe className="h-4 w-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">{selectedLanguage.name}</span>
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden py-1">
            {languages.map((lang) => (
              <button
                key={lang.id}
                className="w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-blue-50 transition-colors"
                onClick={() => {
                  setSelectedLanguage(lang);
                  setIsOpen(false);
                }}
              >
                <span className={selectedLanguage.id === lang.id ? 'text-blue-600 font-medium' : 'text-gray-700'}>
                  {lang.name}
                </span>
                {selectedLanguage.id === lang.id && (
                  <Check className="h-4 w-4 text-blue-600" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
