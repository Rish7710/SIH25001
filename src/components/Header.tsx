import React from 'react';
import { Bell, Globe, Menu, Shield, Users } from 'lucide-react';

interface HeaderProps {
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
  onMenuClick: () => void;
}

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'mni', name: 'Manipuri', native: 'মৈতৈলোন্' },
  { code: 'brx', name: 'Bodo', native: 'बर\'' },
  { code: 'kha', name: 'Khasi', native: 'Khasi' },
  { code: 'lus', name: 'Mizo', native: 'Mizo ṭawng' }
];

export default function Header({ currentLanguage, onLanguageChange, onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-md border-b-2 border-teal-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <button
              onClick={onMenuClick}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-teal-600 hover:bg-gray-100"
            >
              <Menu className="h-6 w-6" />
            </button>
            <Shield className="h-8 w-8 text-teal-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">NER Health Surveillance</h1>
              <p className="text-sm text-gray-600">Early Warning System</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-700 hover:text-teal-600 hover:bg-gray-100 transition-colors">
                <Globe className="h-5 w-5" />
                <span className="hidden sm:inline">
                  {languages.find(lang => lang.code === currentLanguage)?.native}
                </span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors ${
                      currentLanguage === lang.code ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                    }`}
                  >
                    <span className="font-medium">{lang.native}</span>
                    <span className="text-gray-500 ml-2">({lang.name})</span>
                  </button>
                ))}
              </div>
            </div>
            
            <button className="relative p-2 rounded-md text-gray-600 hover:text-teal-600 hover:bg-gray-100 transition-colors">
              <Bell className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            
            <div className="hidden md:flex items-center space-x-2 bg-teal-50 px-3 py-2 rounded-md">
              <Users className="h-4 w-4 text-teal-600" />
              <span className="text-sm font-medium text-teal-700">Health Worker</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}