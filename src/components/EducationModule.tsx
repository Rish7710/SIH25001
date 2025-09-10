import React from 'react';
import { 
  BookOpen, 
  Play, 
  Download, 
  Users, 
  Globe,
  CheckCircle,
  Star,
  Clock,
  Eye
} from 'lucide-react';

const educationalContent = [
  {
    id: 1,
    title: 'Water Purification Methods',
    description: 'Learn simple methods to purify water at home using local resources',
    type: 'video',
    duration: '8 min',
    language: 'Multi-language',
    views: 12567,
    rating: 4.8,
    thumbnail: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 2,
    title: 'Recognizing Waterborne Disease Symptoms',
    description: 'Identify early symptoms of cholera, typhoid, and other waterborne diseases',
    type: 'interactive',
    duration: '12 min',
    language: 'Multi-language',
    views: 8934,
    rating: 4.9,
    thumbnail: 'https://images.pexels.com/photos/4167541/pexels-photo-4167541.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 3,
    title: 'Hygiene Practices for Families',
    description: 'Daily hygiene practices to prevent waterborne diseases in your family',
    type: 'guide',
    duration: '6 min',
    language: 'Multi-language',
    views: 15678,
    rating: 4.7,
    thumbnail: 'https://images.pexels.com/photos/4270088/pexels-photo-4270088.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 4,
    title: 'Community Well Maintenance',
    description: 'How communities can maintain and protect their water sources',
    type: 'video',
    duration: '10 min',
    language: 'Multi-language',
    views: 6789,
    rating: 4.6,
    thumbnail: 'https://images.pexels.com/photos/1030844/pexels-photo-1030844.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

const languages = [
  { code: 'as', name: 'Assamese', flag: '🇮🇳', progress: 95 },
  { code: 'bn', name: 'Bengali', flag: '🇧🇩', progress: 98 },
  { code: 'mni', name: 'Manipuri', flag: '🇮🇳', progress: 87 },
  { code: 'brx', name: 'Bodo', flag: '🇮🇳', progress: 76 },
  { code: 'kha', name: 'Khasi', flag: '🇮🇳', progress: 82 },
  { code: 'lus', name: 'Mizo', flag: '🇮🇳', progress: 79 }
];

const campaigns = [
  {
    id: 1,
    title: 'Monsoon Health Preparedness',
    description: 'Special awareness campaign for monsoon season disease prevention',
    reach: '45,678 people',
    completion: 73,
    status: 'active'
  },
  {
    id: 2,
    title: 'Rural Water Safety Initiative',
    description: 'Targeted campaign for remote tribal communities',
    reach: '12,345 people',
    completion: 56,
    status: 'active'
  },
  {
    id: 3,
    title: 'School Health Education',
    description: 'Educational program for students and teachers',
    reach: '23,456 students',
    completion: 89,
    status: 'completed'
  }
];

export default function EducationModule() {
  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'interactive': return Users;
      case 'guide': return BookOpen;
      default: return BookOpen;
    }
  };

  const getContentTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'interactive': return 'bg-blue-100 text-blue-700';
      case 'guide': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Education Hub</h1>
          <p className="text-gray-600 mt-2">Educational resources and awareness campaigns for disease prevention</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Play className="h-4 w-4" />
            <span>Create Campaign</span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Download Materials</span>
          </button>
        </div>
      </div>

      {/* Education Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-50 p-3 rounded-lg">
              <BookOpen className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">47</h3>
              <p className="text-gray-600 text-sm">Educational Materials</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">89,456</h3>
              <p className="text-gray-600 text-sm">People Reached</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-50 p-3 rounded-lg">
              <Globe className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">6</h3>
              <p className="text-gray-600 text-sm">Languages Supported</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-50 p-3 rounded-lg">
              <Star className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">4.8</h3>
              <p className="text-gray-600 text-sm">Average Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Educational Resources</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationalContent.map((content) => {
              const Icon = getContentTypeIcon(content.type);
              return (
                <div key={content.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 flex space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getContentTypeColor(content.type)}`}>
                        {content.type.toUpperCase()}
                      </span>
                      <span className="bg-black bg-opacity-70 text-white px-2 py-1 text-xs rounded-full">
                        {content.duration}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <button className="bg-white rounded-full p-3 text-gray-800 hover:bg-gray-100 transition-colors">
                        <Icon className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{content.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{content.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{content.views.toLocaleString()}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{content.rating}</span>
                        </span>
                      </div>
                      <span className="flex items-center space-x-1">
                        <Globe className="h-4 w-4" />
                        <span>{content.language}</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Support */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Globe className="h-5 w-5 text-blue-600 mr-2" />
              Multi-Language Support
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {languages.map((language) => (
              <div key={language.code} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-medium text-gray-900">{language.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${language.progress}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-10 text-right">{language.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Campaigns */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Awareness Campaigns</h2>
          </div>
          <div className="p-6 space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{campaign.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    campaign.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {campaign.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{campaign.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{campaign.reach}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${campaign.completion}%` }}
                      />
                    </div>
                    <span className="text-gray-600">{campaign.completion}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Engagement */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl shadow-lg text-white">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Community Engagement Program
              </h2>
              <p className="text-green-100 mt-2">Train local volunteers as health educators</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">156</p>
              <p className="text-sm text-green-100">Active Volunteers</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Training Sessions</h3>
              <p className="text-2xl font-bold mt-1">23</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Villages Covered</h3>
              <p className="text-2xl font-bold mt-1">89</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Households Reached</h3>
              <p className="text-2xl font-bold mt-1">12,456</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}