import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Droplets, 
  AlertTriangle,
  CheckCircle,
  MapPin,
  Activity
} from 'lucide-react';

const stats = [
  {
    title: 'Active Cases',
    value: '1,247',
    change: '+12%',
    trend: 'up',
    icon: Users,
    color: 'bg-red-50 text-red-600'
  },
  {
    title: 'Water Sources Tested',
    value: '89',
    change: '+5%',
    trend: 'up',
    icon: Droplets,
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Active Alerts',
    value: '7',
    change: '-23%',
    trend: 'down',
    icon: AlertTriangle,
    color: 'bg-orange-50 text-orange-600'
  },
  {
    title: 'Preventive Actions',
    value: '156',
    change: '+8%',
    trend: 'up',
    icon: CheckCircle,
    color: 'bg-green-50 text-green-600'
  }
];

const recentAlerts = [
  {
    id: 1,
    location: 'Guwahati, Assam',
    disease: 'Diarrhea Outbreak',
    severity: 'high',
    time: '2 hours ago',
    affected: 23
  },
  {
    id: 2,
    location: 'Imphal, Manipur',
    disease: 'Water Contamination',
    severity: 'medium',
    time: '5 hours ago',
    affected: 12
  },
  {
    id: 3,
    location: 'Shillong, Meghalaya',
    disease: 'Typhoid Cases',
    severity: 'low',
    time: '1 day ago',
    affected: 8
  }
];

const hotspots = [
  { location: 'Kamrup District', cases: 156, trend: 'increasing' },
  { location: 'Thoubal District', cases: 98, trend: 'stable' },
  { location: 'East Khasi Hills', cases: 72, trend: 'decreasing' },
  { location: 'Champhai District', cases: 45, trend: 'stable' },
  { location: 'Kokrajhar District', cases: 34, trend: 'increasing' }
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Surveillance Dashboard</h1>
          <p className="text-gray-600 mt-2">Real-time monitoring of water-borne diseases in NER</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
            Generate Report
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Export Data
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                <p className="text-gray-600 text-sm mt-1">{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
              Recent Alerts
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      alert.severity === 'high' ? 'bg-red-500' :
                      alert.severity === 'medium' ? 'bg-orange-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">{alert.disease}</h3>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {alert.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{alert.affected} affected</p>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disease Hotspots */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <MapPin className="h-5 w-5 text-red-600 mr-2" />
              Disease Hotspots
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {hotspots.map((hotspot, index) => (
                <div key={index} className="flex items-center justify-between py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-600">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{hotspot.location}</h3>
                      <p className="text-sm text-gray-600">{hotspot.cases} cases</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    hotspot.trend === 'increasing' ? 'bg-red-100 text-red-700' :
                    hotspot.trend === 'decreasing' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {hotspot.trend}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Prediction Panel */}
      <div className="bg-gradient-to-r from-blue-500 to-teal-600 rounded-xl shadow-lg text-white">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                AI Outbreak Prediction
              </h2>
              <p className="text-blue-100 mt-2">Based on current data trends and environmental factors</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">73%</p>
              <p className="text-sm text-blue-100">Risk Level</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Monsoon Impact</h3>
              <p className="text-2xl font-bold mt-1">High</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Water Quality</h3>
              <p className="text-2xl font-bold mt-1">Poor</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h3 className="font-medium">Next Alert</h3>
              <p className="text-2xl font-bold mt-1">2-3 Days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}