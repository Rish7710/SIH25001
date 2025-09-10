import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DataCollection from './components/DataCollection';
import WaterQuality from './components/WaterQuality';
import AlertSystem from './components/AlertSystem';
import EducationModule from './components/EducationModule';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'data-collection':
        return <DataCollection />;
      case 'water-quality':
        return <WaterQuality />;
      case 'alerts':
        return <AlertSystem />;
      case 'education':
        return <EducationModule />;
      case 'community':
        return <Dashboard />; // Placeholder for now
      case 'hotspots':
        return <Dashboard />; // Placeholder for now
      case 'settings':
        return <Dashboard />; // Placeholder for now
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        onMenuClick={() => setSidebarOpen(true)}
      />
      
      <div className="flex">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 md:ml-64">
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}

export default App;