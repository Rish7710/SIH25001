import React from 'react';
import { 
  BarChart3, 
  Droplets, 
  Users, 
  AlertTriangle, 
  BookOpen, 
  MapPin,
  Activity,
  Settings,
  X
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3, color: 'text-blue-600' },
  { id: 'data-collection', label: 'Health Data', icon: Activity, color: 'text-green-600' },
  { id: 'water-quality', label: 'Water Quality', icon: Droplets, color: 'text-cyan-600' },
  { id: 'alerts', label: 'Alerts & Warnings', icon: AlertTriangle, color: 'text-red-600' },
  { id: 'community', label: 'Community Reports', icon: Users, color: 'text-purple-600' },
  { id: 'education', label: 'Health Education', icon: BookOpen, color: 'text-indigo-600' },
  { id: 'hotspots', label: 'Disease Hotspots', icon: MapPin, color: 'text-orange-600' },
  { id: 'settings', label: 'Settings', icon: Settings, color: 'text-gray-600' }
];

export default function Sidebar({ activeSection, onSectionChange, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-30 md:relative md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Navigation</h2>
            <button
              onClick={onClose}
              className="md:hidden p-1 rounded-md text-gray-600 hover:text-gray-800 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <nav className="mt-4 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id);
                  onClose();
                }}
                className={`w-full flex items-center space-x-3 px-3 py-3 mb-1 rounded-lg text-left transition-all duration-200 hover:bg-gray-50 ${
                  activeSection === item.id
                    ? 'bg-teal-50 border-r-4 border-teal-500 text-teal-700'
                    : 'text-gray-700'
                }`}
              >
                <Icon className={`h-5 w-5 ${
                  activeSection === item.id ? 'text-teal-600' : item.color
                }`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span className="text-sm font-medium">Emergency Hotline</span>
            </div>
            <p className="text-lg font-bold mt-1">108 / 102</p>
            <p className="text-xs opacity-90">Available 24/7</p>
          </div>
        </div>
      </div>
    </>
  );
}