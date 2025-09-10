import React from 'react';
import { 
  Droplets, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  MapPin,
  Clock
} from 'lucide-react';

const waterSources = [
  {
    id: 1,
    name: 'Brahmaputra River - Guwahati',
    pH: 7.2,
    turbidity: 45,
    bacteria: 'High',
    status: 'unsafe',
    lastTested: '2 hours ago',
    trend: 'down'
  },
  {
    id: 2,
    name: 'Community Well - Imphal',
    pH: 6.8,
    turbidity: 12,
    bacteria: 'Low',
    status: 'safe',
    lastTested: '4 hours ago',
    trend: 'stable'
  },
  {
    id: 3,
    name: 'Umiam Lake - Shillong',
    pH: 7.8,
    turbidity: 8,
    bacteria: 'None',
    status: 'safe',
    lastTested: '1 hour ago',
    trend: 'up'
  },
  {
    id: 4,
    name: 'Tlawng River - Aizawl',
    pH: 6.5,
    turbidity: 28,
    bacteria: 'Medium',
    status: 'caution',
    lastTested: '3 hours ago',
    trend: 'down'
  }
];

const qualityParams = [
  {
    parameter: 'pH Level',
    current: '7.1',
    optimal: '6.5 - 8.5',
    status: 'good',
    icon: Droplets
  },
  {
    parameter: 'Turbidity (NTU)',
    current: '23.5',
    optimal: '< 5',
    status: 'warning',
    icon: AlertTriangle
  },
  {
    parameter: 'Bacterial Count',
    current: 'Medium',
    optimal: 'None',
    status: 'danger',
    icon: XCircle
  },
  {
    parameter: 'Temperature (°C)',
    current: '26.8',
    optimal: '20 - 30',
    status: 'good',
    icon: CheckCircle
  }
];

export default function WaterQuality() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Water Quality Monitoring</h1>
          <p className="text-gray-600 mt-2">Real-time monitoring of water sources across NER</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh Data</span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Add Source
          </button>
        </div>
      </div>

      {/* Quality Parameters Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {qualityParams.map((param, index) => {
          const Icon = param.icon;
          const statusColors = {
            good: 'bg-green-50 text-green-600 border-green-200',
            warning: 'bg-orange-50 text-orange-600 border-orange-200',
            danger: 'bg-red-50 text-red-600 border-red-200'
          };
          
          return (
            <div key={index} className={`bg-white rounded-xl shadow-sm border-2 p-6 ${statusColors[param.status as keyof typeof statusColors]}`}>
              <div className="flex items-center justify-between mb-4">
                <Icon className="h-6 w-6" />
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  param.status === 'good' ? 'bg-green-100 text-green-700' :
                  param.status === 'warning' ? 'bg-orange-100 text-orange-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {param.status.toUpperCase()}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{param.parameter}</h3>
                <p className="text-2xl font-bold mt-1">{param.current}</p>
                <p className="text-sm text-gray-600 mt-1">Optimal: {param.optimal}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Water Sources Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Water Sources Status</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source Location
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  pH Level
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Turbidity
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bacteria
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Tested
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {waterSources.map((source) => (
                <tr key={source.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{source.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {source.pH}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {source.turbidity} NTU
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      source.bacteria === 'None' ? 'bg-green-100 text-green-700' :
                      source.bacteria === 'Low' ? 'bg-yellow-100 text-yellow-700' :
                      source.bacteria === 'Medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {source.bacteria}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      source.status === 'safe' ? 'bg-green-100 text-green-800' :
                      source.status === 'caution' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {source.status === 'safe' && <CheckCircle className="h-3 w-3 mr-1" />}
                      {source.status === 'caution' && <AlertTriangle className="h-3 w-3 mr-1" />}
                      {source.status === 'unsafe' && <XCircle className="h-3 w-3 mr-1" />}
                      {source.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-1" />
                      {source.lastTested}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`flex items-center ${
                      source.trend === 'up' ? 'text-green-600' :
                      source.trend === 'down' ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {source.trend === 'up' && <TrendingUp className="h-4 w-4" />}
                      {source.trend === 'down' && <TrendingDown className="h-4 w-4" />}
                      {source.trend === 'stable' && <div className="h-4 w-4 bg-gray-400 rounded-full" />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* IoT Sensors Map */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">IoT Sensor Network</h2>
        </div>
        <div className="p-6">
          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg p-8 text-center">
            <MapPin className="h-16 w-16 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Sensor Map</h3>
            <p className="text-gray-600 mb-4">
              View real-time data from 47 IoT sensors deployed across the Northeastern Region
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">32</div>
                <div className="text-sm text-gray-600">Active Sensors</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">12</div>
                <div className="text-sm text-gray-600">Maintenance</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600">3</div>
                <div className="text-sm text-gray-600">Offline</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">89%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}