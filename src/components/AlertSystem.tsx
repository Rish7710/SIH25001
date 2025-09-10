import React from 'react';
import { 
  AlertTriangle, 
  Bell, 
  Send, 
  Users, 
  MapPin, 
  Clock,
  CheckCircle,
  XCircle,
  Volume2,
  MessageSquare,
  Phone
} from 'lucide-react';

const activeAlerts = [
  {
    id: 1,
    title: 'Diarrhea Outbreak - Guwahati District',
    severity: 'high',
    location: 'Kamrup Metropolitan, Assam',
    affectedPopulation: 156,
    timeAgo: '2 hours ago',
    status: 'active',
    description: 'Increased cases of acute diarrhea reported in 5 villages. Water contamination suspected.',
    actions: ['Health teams deployed', 'Water sources tested', 'Community alert sent']
  },
  {
    id: 2,
    title: 'Water Contamination Alert',
    severity: 'medium',
    location: 'Thoubal District, Manipur',
    affectedPopulation: 89,
    timeAgo: '5 hours ago',
    status: 'investigating',
    description: 'High bacterial count detected in community well. Residents advised to boil water.',
    actions: ['Water testing in progress', 'Alternative sources identified']
  },
  {
    id: 3,
    title: 'Typhoid Cases Increase',
    severity: 'low',
    location: 'East Khasi Hills, Meghalaya',
    affectedPopulation: 34,
    timeAgo: '1 day ago',
    status: 'monitoring',
    description: 'Gradual increase in typhoid cases over the past week. Preventive measures initiated.',
    actions: ['Vaccination drive started', 'Health awareness campaign']
  }
];

const notificationChannels = [
  {
    name: 'SMS Alerts',
    description: 'Send alerts via SMS to registered health workers',
    recipients: '2,847 contacts',
    status: 'active',
    icon: MessageSquare
  },
  {
    name: 'Voice Calls',
    description: 'Automated voice alerts in local languages',
    recipients: '1,234 contacts',
    status: 'active',
    icon: Phone
  },
  {
    name: 'Mobile App Push',
    description: 'Push notifications to mobile app users',
    recipients: '5,623 users',
    status: 'active',
    icon: Bell
  },
  {
    name: 'Public Address',
    description: 'Community announcements via local PA systems',
    recipients: '156 villages',
    status: 'manual',
    icon: Volume2
  }
];

export default function AlertSystem() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-50 text-red-700 border-red-200';
      case 'medium': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'low': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'investigating': return 'bg-orange-100 text-orange-800';
      case 'monitoring': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Alert Management System</h1>
          <p className="text-gray-600 mt-2">Monitor and manage health alerts across the region</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Create Alert</span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Send className="h-4 w-4" />
            <span>Broadcast</span>
          </button>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-50 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">7</h3>
              <p className="text-gray-600 text-sm">Active Alerts</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-50 p-3 rounded-lg">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">2,847</h3>
              <p className="text-gray-600 text-sm">People Affected</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-50 p-3 rounded-lg">
              <Send className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">15,678</h3>
              <p className="text-gray-600 text-sm">Alerts Sent Today</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">23</h3>
              <p className="text-gray-600 text-sm">Resolved This Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Active Health Alerts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {activeAlerts.map((alert) => (
            <div key={alert.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex space-x-4">
                  <div className={`p-3 rounded-lg border-2 ${getSeverityColor(alert.severity)}`}>
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(alert.status)}`}>
                        {alert.status.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        alert.severity === 'high' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {alert.severity.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{alert.description}</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{alert.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{alert.affectedPopulation} affected</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{alert.timeAgo}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-700">Actions Taken:</p>
                      {alert.actions.map((action, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Update
                  </button>
                  <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Resolve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Channels */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Notification Channels</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {notificationChannels.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{channel.name}</h3>
                  </div>
                  <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                    channel.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {channel.status.toUpperCase()}
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">{channel.description}</p>
                <p className="text-sm font-medium text-blue-600">{channel.recipients}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Broadcast */}
      <div className="bg-gradient-to-r from-red-500 to-orange-600 rounded-xl shadow-lg text-white">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold flex items-center">
                <Volume2 className="h-5 w-5 mr-2" />
                Emergency Broadcast System
              </h2>
              <p className="text-red-100 mt-2">Send immediate alerts to all channels simultaneously</p>
            </div>
            <button className="bg-white text-red-600 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors font-semibold">
              EMERGENCY BROADCAST
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}